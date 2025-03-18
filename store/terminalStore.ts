import type { Terminal } from "@xterm/xterm";
import LocalEchoController from "local-echo";
import { api } from "~/services/api";
import type { User } from "~/types/deskTypes";
import spkAsciiBase64 from "~/public/img/spk_ascii_base_64.txt?raw";
import terminalHeaderGreet from "~/public/utils/terminalHeaderGreet.txt?raw";
import terminalFooterGreet from "~/public/utils/terminalFooterGreet.txt?raw";
import {
    TerminalCommands,
    TerminalPromptKeys,
    terminalPromptsDict,
    userLoginOtpErrorsDict,
    UserLoginState,
    UserRegisterState,
    UserResetPasswordState,
    type UserRegisterCredentials,
    type UserResetPasswordCredentials,
} from "~/types/terminalTypes";
import { useNotification } from "~/composables/utils/useNotification";
import { NotificationType } from "~/types/notificationType";
import { useModalStore } from "./modalStore";

export const useTerminalStore = defineStore("terminal", () => {
    const { login, logout } = useSanctumAuth();
    const modalStore = useModalStore();
    const router = useRouter();

    const localEcho = new LocalEchoController();
    const terminalInstance = ref<Terminal>();
    const user = useSanctumUser<User>();

    const commandHandlers: {
        [key in TerminalCommands]: (input: string) => void;
    } = {
        [TerminalCommands.Login]: (input: string) => loginCommand(input),
        [TerminalCommands.Logout]: (_input: string) => logoutCommand(),
        [TerminalCommands.Register]: (input: string) => register(input),
        [TerminalCommands.Clear]: (_input: string) => {
            terminalInstance.value?.clear();
            setInitialTerminalGreetings();
            readLine();
        },
        [TerminalCommands.help]: (_input: string) => help(),
        [TerminalCommands.Otp]: (input: string) => checkOtpOnLogin(input),
        [TerminalCommands.ResetPassword]: (input: string) =>
            resetPassword(input),
    };

    const userLoginCredentials = ref<{ email: string; password: string }>({
        email: "",
        password: "",
    });
    const userRegisterCredentials = ref<UserRegisterCredentials>({
        email: "",
        password: "",
        passwordConfirmation: "",
        username: "",
    });
    const userResetPasswordCredentials = ref<UserResetPasswordCredentials>({
        email: "",
        password: "",
        passwordConfirmation: "",
        otp: undefined,
    });
    const selectedCommand = ref<TerminalCommands>();

    const registerUserState = ref<UserRegisterState>();
    const userLoginState = ref<UserLoginState>();
    const userResetPasswordState = ref<UserResetPasswordState>();

    const userPromptPrefix = computed<string>(() => {
        if (!user.value) return "[spk_console]: ";

        return `[${user.value.name}]: `;
    });

    const init = async (terminal: Terminal, terminalRef: HTMLDivElement) => {
        const { ImageAddon } = await import("@xterm/addon-image");

        const imageAddon = new ImageAddon({
            enableSizeReports: false,
            sixelSupport: false,
            iipSupport: true,
            storageLimit: 128,
            iipSizeLimit: 20000000,
        });

        // Set up addons
        terminal.loadAddon(localEcho);
        terminal.loadAddon(imageAddon);

        terminal.open(terminalRef);

        // Wait for next frame to ensure DOM is ready
        await new Promise((resolve) => requestAnimationFrame(resolve));

        terminal.focus();

        terminalInstance.value = terminal;

        // Wait for another frame before writing the image
        await new Promise((resolve) => requestAnimationFrame(resolve));
        setInitialTerminalGreetings();
    };

    const displaySpkAscii = () => {
        if (!terminalInstance.value) return;

        const padding = " ".repeat(24);

        // Display Base 64 SPK ASCII art using IIP protocol
        terminalInstance.value.writeln(
            `${padding}\u001b]1337;File=size=${
                atob(spkAsciiBase64).length
            };inline=1:${spkAsciiBase64}\u0007\n`
        );
    };

    const displayGreetHeader = (): void => {
        if (!terminalInstance.value) return;

        terminalInstance.value.writeln(terminalHeaderGreet);

        terminalInstance.value.writeln(
            "     Welcome in the spk_console. Please enter a command to initiate an action."
        );
        terminalInstance.value.writeln(
            "     Type 'help' to see available commands. \n"
        );
    };

    const displayGreetFooter = (): void => {
        if (!terminalInstance.value) return;

        terminalInstance.value.writeln(`${terminalFooterGreet}\n`);
    };

    const setInitialTerminalGreetings = () => {
        displayGreetHeader();
        displaySpkAscii();
        displayGreetFooter();
    };

    const readLine = (prompt?: string) => {
        localEcho
            .read(prompt ?? userPromptPrefix.value)
            .then((input: string) => {
                // If a command is already selected, execute it
                if (selectedCommand.value)
                    return commandHandlers[selectedCommand.value](input);

                if (input in commandHandlers)
                    return commandHandlers[input as TerminalCommands](input);

                localEcho.println(`Command not found: ${input}`);
                readLine();
            });
    };

    /**
     * Command for logging in a user
     */
    const loginCommand = async (input: string) => {
        if (user.value) {
            terminalInstance.value?.writeln("User is already logged in");
            return readLine();
        }

        switch (userLoginState.value) {
            case UserLoginState.Email:
                if (!validateEmail(input)) {
                    localEcho.println("Invalid email format");
                    return readLine(
                        terminalPromptsDict[TerminalPromptKeys.Email]
                    );
                }

                terminalInstance.value?.writeln(
                    terminalPromptsDict[TerminalPromptKeys.Password]
                );

                userLoginCredentials.value.email = input;
                userLoginState.value = UserLoginState.Password;

                await silentReadLine();

                return loginCommand(userLoginCredentials.value.password);

            case UserLoginState.Password:
                userLoginState.value = UserLoginState.OtpConfirmation;

                return signUser();
            case UserLoginState.OtpConfirmation:
                // check that provided input can be converted to a number
                if (!Number.isFinite(Number(input))) {
                    return readLine(
                        terminalPromptsDict[TerminalPromptKeys.OtpBadFormat]
                    );
                }

                return checkOtpValidity(
                    +input,
                    userLoginCredentials.value.email
                );

            default:
                selectedCommand.value = TerminalCommands.Login;
                userLoginState.value = UserLoginState.Email;

                return readLine(terminalPromptsDict[TerminalPromptKeys.Email]);
        }
    };

    /**
     * Command for registering a user
     */
    const register = async (input: string): Promise<void> => {
        if (user.value) {
            terminalInstance.value?.writeln("User is already logged in");
            return readLine();
        }

        switch (registerUserState.value) {
            case UserRegisterState.Username:
                if (!input) {
                    return readLine(
                        terminalPromptsDict[TerminalPromptKeys.EmptyUsername]
                    );
                }

                userRegisterCredentials.value.username = input;
                registerUserState.value = UserRegisterState.Email;

                return readLine(terminalPromptsDict[TerminalPromptKeys.Email]);

            case UserRegisterState.Email:
                if (!validateEmail(input)) {
                    localEcho.println("Invalid email format");
                    return readLine(
                        terminalPromptsDict[TerminalPromptKeys.Email]
                    );
                }

                userRegisterCredentials.value.email = input;
                registerUserState.value = UserRegisterState.Password;

                return await register(userRegisterCredentials.value.email);

            case UserRegisterState.Password:
                terminalInstance.value?.writeln(
                    terminalPromptsDict[TerminalPromptKeys.ChoosePassword]
                );

                await silentReadLine(registerUserState.value);

                registerUserState.value = UserRegisterState.ConfirmPassword;

                return await register(userRegisterCredentials.value.password);

            case UserRegisterState.ConfirmPassword:
                terminalInstance.value?.writeln(
                    terminalPromptsDict[TerminalPromptKeys.ConfirmPassword]
                );

                await silentReadLine(registerUserState.value);

                const isPasswordValid = await checkPasswordValidity(
                    TerminalCommands.Register
                );

                if (!isPasswordValid) {
                    return await register(
                        userRegisterCredentials.value.password
                    );
                }

                const isRegisterSuccess = await registerUser();

                if (!isRegisterSuccess) return;

                registerUserState.value = UserRegisterState.OtpConfirmation;

                return readLine(
                    terminalPromptsDict[TerminalPromptKeys.OtpConfirmation]
                );
            case UserRegisterState.OtpConfirmation:
                // check that provided input can be converted to a number
                if (!Number.isFinite(Number(input))) {
                    return readLine(
                        terminalPromptsDict[TerminalPromptKeys.OtpBadFormat]
                    );
                }

                return checkOtpValidity(
                    +input,
                    userRegisterCredentials.value.email
                );

            default:
                selectedCommand.value = TerminalCommands.Register;
                registerUserState.value = UserRegisterState.Username;
                return readLine(
                    terminalPromptsDict[TerminalPromptKeys.Username]
                );
        }
    };

    const resetPassword = async (input: string) => {
        if (user.value) {
            terminalInstance.value?.writeln("User is already logged in");
            return readLine();
        }

        switch (userResetPasswordState.value) {
            case UserResetPasswordState.Email:
                if (!validateEmail(input)) {
                    localEcho.println("Invalid email format");
                    return readLine(
                        terminalPromptsDict[TerminalPromptKeys.Email]
                    );
                }

                userResetPasswordState.value =
                    UserResetPasswordState.OtpConfirmation;
                userResetPasswordCredentials.value.email = input;

                const isPasswordOtpSent = await sendResetPasswordEmail(input);

                if (!isPasswordOtpSent) {
                    resetAll();

                    return readLine();
                }

                return readLine(
                    terminalPromptsDict[TerminalPromptKeys.OtpResetPassword]
                );

            case UserResetPasswordState.OtpConfirmation:
                // check that provided input can be converted to a number
                if (!Number.isFinite(Number(input))) {
                    return readLine(
                        terminalPromptsDict[TerminalPromptKeys.OtpBadFormat]
                    );
                }

                const isOtpValid = await checkOtpResetPassword(
                    +input,
                    userResetPasswordCredentials.value.email
                );

                if (!isOtpValid) {
                    return;
                }

                userResetPasswordState.value = UserResetPasswordState.Password;
                userResetPasswordCredentials.value.otp = +input;

                return resetPassword(
                    terminalPromptsDict[TerminalPromptKeys.Password]
                );

            case UserResetPasswordState.Password:
                terminalInstance.value?.writeln(
                    terminalPromptsDict[TerminalPromptKeys.Password]
                );

                await silentReadLine();

                userResetPasswordState.value =
                    UserResetPasswordState.ConfirmPassword;

                return resetPassword(
                    terminalPromptsDict[TerminalPromptKeys.ConfirmPassword]
                );

            case UserResetPasswordState.ConfirmPassword:
                terminalInstance.value?.writeln(
                    terminalPromptsDict[TerminalPromptKeys.ConfirmPassword]
                );

                await silentReadLine();

                const isPasswordValid = await checkPasswordValidity(
                    TerminalCommands.ResetPassword
                );

                if (!isPasswordValid) {
                    return await resetPassword(
                        userRegisterCredentials.value.password
                    );
                }

                const isPassworkOtpSentawait = await resetPasswordQuery();

                if (!isPassworkOtpSentawait) return;

                terminalInstance.value?.writeln(
                    terminalPromptsDict[TerminalPromptKeys.PasswordResetSuccess]
                );
                resetAll();

                return readLine();

            default:
                selectedCommand.value = TerminalCommands.ResetPassword;
                userResetPasswordState.value = UserResetPasswordState.Email;

                return readLine(terminalPromptsDict[TerminalPromptKeys.Email]);
        }
    };

    const resetPasswordQuery = async (): Promise<boolean> => {
        let isPassworkOtpSent = false;

        try {
            await api.post("otp/reset-password", {
                email: userResetPasswordCredentials.value.email,
                password: userResetPasswordCredentials.value.password,
                otp: userResetPasswordCredentials.value.otp,
            });

            isPassworkOtpSent = true;
        } catch (error: any) {
            localEcho.println(
                error.response.data.message ?? "An error occurred, try again"
            );

            isPassworkOtpSent = false;
            resetAll();
        }

        return isPassworkOtpSent;
    };

    const sendResetPasswordEmail = async (email: string): Promise<boolean> => {
        let isPassworkOtpSent = false;

        try {
            await api.post("otp/forget-password", {
                email,
            });

            isPassworkOtpSent = true;
        } catch (error: any) {
            localEcho.println(
                error.response.data.message ?? "An error occurred, try again"
            );

            isPassworkOtpSent = false;
        }

        return isPassworkOtpSent;
    };

    const logoutCommand = async (): Promise<void> => {
        if (!user.value) {
            terminalInstance.value?.writeln("User is not logged in");
            return readLine();
        }

        await logout();
        terminalInstance.value?.writeln("User logged out successfully");
        modalStore.$reset();

        useNotification({
            message: "User successfully logged out",
            type: NotificationType.Success,
        });

        router.push({ name: "login" });
    };

    const signUser = async (): Promise<void> => {
        try {
            await login(userLoginCredentials.value);
            localEcho.println("User signed in successfully");

            resetLogin();

            useNotification({
                message: `Welcome back ${user.value?.name}`,
                type: NotificationType.Success,
            });

            router.push({ name: "index" });

            return readLine();
        } catch (error: any) {
            if (
                Object.values(userLoginOtpErrorsDict).includes(
                    error.response._data.message
                )
            ) {
                selectedCommand.value = TerminalCommands.Otp;
                return readLine(error.response._data.message);
            }

            localEcho.println(
                error.response?._data?.message ?? "An error occurred, try again"
            );
            resetLogin();
            return readLine();
        }
    };

    const registerUser = async (): Promise<boolean> => {
        localEcho.println("Creating user...");
        let isRegisterSuccess = false;

        try {
            await api.get("sanctum/csrf-cookie");

            await api.post("register", {
                email: userRegisterCredentials.value.email,
                password: userRegisterCredentials.value.password,
                name: userRegisterCredentials.value.username,
            });

            isRegisterSuccess = true;
        } catch (error: any) {
            resetRegister();
            localEcho.println(
                error.response.data.message ?? "An error occurred, try again"
            );
            readLine();

            isRegisterSuccess = false;
        }

        return isRegisterSuccess;
    };

    const checkOtpOnLogin = async (otp: string): Promise<void> => {
        // check that provided input can be converted to a number
        if (!Number.isFinite(Number(otp))) {
            return readLine(
                terminalPromptsDict[TerminalPromptKeys.OtpBadFormat]
            );
        }

        await checkOtpValidity(+otp, userLoginCredentials.value.email);
    };

    const checkOtpValidity = async (otp: number, email: string) => {
        try {
            await api.post("otp/verify", {
                otp,
                email,
            });

            localEcho.println("OTP confirmed successfully, please login");

            resetAll();
            readLine();
        } catch (error: any) {
            if (!error.response.data.message) {
                localEcho.println("An error occurred, try again");
                resetAll();

                return readLine();
            }

            readLine(error.response.data.message);
        }
    };

    const checkOtpResetPassword = async (
        otp: number,
        email: string
    ): Promise<boolean> => {
        let isOtpValid = false;

        try {
            await api.post("otp/password-code", {
                otp,
                email,
            });

            isOtpValid = true;
        } catch (error: any) {
            isOtpValid = false;

            if (!error.response.data.message) {
                localEcho.println("An error occurred, try again");
                resetAll();
                readLine();

                return isOtpValid;
            }

            readLine(error.response.data.message);
        }

        return isOtpValid;
    };

    const help = () => {
        terminalInstance.value?.writeln("Available commands:");
        Object.values(TerminalCommands)
            .filter((command) => command !== TerminalCommands.Otp)
            .forEach((command) => {
                terminalInstance.value?.writeln(`- ${command}`);
            });

        readLine();
    };

    const validateEmail = (email: string) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return emailRegex.test(email);
    };

    const silentReadLine = async (state?: UserRegisterState) => {
        // Create a promise that resolves when the Enter key is pressed
        const enterKeyPressed = new Promise<void>((resolve) => {
            const passwordListener = terminalInstance.value?.onData((data) => {
                if (
                    userResetPasswordState.value ===
                    UserResetPasswordState.Password
                ) {
                    return (userResetPasswordCredentials.value.password +=
                        data);
                } else if (
                    userResetPasswordState.value ===
                    UserResetPasswordState.ConfirmPassword
                ) {
                    return (userResetPasswordCredentials.value.passwordConfirmation +=
                        data);
                }

                if (!state) {
                    return (userLoginCredentials.value.password += data);
                }

                if (state === UserRegisterState.Password) {
                    userRegisterCredentials.value.password += data;
                } else {
                    userRegisterCredentials.value.passwordConfirmation += data;
                }
            });

            terminalInstance.value?.onKey((key) => {
                if (key.domEvent.key === "Enter") {
                    console.log("Enter key pressed LISTENER");
                    passwordListener?.dispose();
                    resolve(); // Resolve the promise when Enter is pressed
                }
            });
        });

        await enterKeyPressed; // Wait here until the promise resolves
    };

    const checkPasswordValidity = async (
        selectedCommand: TerminalCommands
    ): Promise<boolean> => {
        const isRegisterCommand = selectedCommand === TerminalCommands.Register;
        const credentials = isRegisterCommand
            ? userRegisterCredentials.value
            : userResetPasswordCredentials.value;
        const state = isRegisterCommand
            ? registerUserState
            : userResetPasswordState;
        const stateEnum = isRegisterCommand
            ? UserRegisterState.Password
            : UserResetPasswordState.Password;

        if (credentials.password !== credentials.passwordConfirmation) {
            credentials.password = "";
            credentials.passwordConfirmation = "";

            state.value = stateEnum;

            terminalInstance.value?.writeln(
                terminalPromptsDict[TerminalPromptKeys.BadPassword]
            );

            return false;
        }

        return true;
    };

    const resetRegister = () => {
        registerUserState.value = undefined;
        selectedCommand.value = undefined;
        userRegisterCredentials.value = {
            email: "",
            password: "",
            passwordConfirmation: "",
            username: "",
        };
    };

    const resetLogin = () => {
        userLoginState.value = undefined;
        selectedCommand.value = undefined;
        userLoginCredentials.value = {
            email: "",
            password: "",
        };
    };

    const resetPasswordFields = () => {
        userResetPasswordState.value = undefined;
        selectedCommand.value = undefined;
        userResetPasswordCredentials.value = {
            email: "",
            password: "",
            passwordConfirmation: "",
            otp: undefined,
        };
    };

    const resetAll = () => {
        resetRegister();
        resetLogin();
        resetPasswordFields();
    };

    return {
        localEcho,
        terminalInstance,
        selectedCommand,
        userLoginState,
        userLoginCredentials,
        init,
        readLine,
        resetAll,
    };
});
