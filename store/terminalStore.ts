import type { Terminal } from "@xterm/xterm";
import LocalEchoController from "local-echo";
import { api } from "~/services/api";
import type { User } from "~/types/deskTypes";
import spkAsciiSixel from "~/public/img/spk.sixel?raw";
import terminalHeaderGreet from "~/public/utils/terminalHeaderGreet.txt?raw";
import terminalFooterGreet from "~/public/utils/terminalFooterGreet.txt?raw";
import {
    TerminalCommands,
    TerminalPromptKeys,
    UserRegisterState,
} from "~/types/terminalTypes";

interface UserRegisterCredentials {
    email: string;
    password: string;
    passwordConfirmation: string;
    username: string;
}

const terminalPromptsDict = {
    [TerminalPromptKeys.Email]: "Your email: ",
    [TerminalPromptKeys.Password]: "Your password: ",
    [TerminalPromptKeys.ConfirmPassword]: "Confirm your password: ",
    [TerminalPromptKeys.BadPassword]: "Passwords do not match",
    [TerminalPromptKeys.Default]: "~$ ",
    [TerminalPromptKeys.Username]: "Your username: ",
};

const errorMessagesDict: Record<number, string> = {
    401: "Invalid credentials",
    422: "Invalid input format",
};

export const useTerminalStore = defineStore("terminal", () => {
    const { login, logout } = useSanctumAuth();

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
    const selectedCommand = ref<TerminalCommands>();
    const registerUserState = ref<UserRegisterState>();

    const userPromptPrefix = computed<string>(() => {
        if (!user.value) return "[spk_console]: ";

        return `[${user.value.name}]: `;
    });

    const init = async (terminal: Terminal, terminalRef: HTMLDivElement) => {
        const { ImageAddon } = await import("@xterm/addon-image");

        const imageAddon = new ImageAddon({
            sixelSupport: true,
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

        const imageWidth = 45;
        const cols = terminalInstance.value.cols;

        // Calculate horizontal padding
        const horizontalPadding = Math.max(
            0,
            Math.floor((cols - imageWidth) / 2)
        );

        // Add horizontal padding
        const paddedImage = " ".repeat(horizontalPadding) + spkAsciiSixel;

        terminalInstance.value.writeln(paddedImage);
    };

    // async function displayImage() {
    //     // Fetch the image and convert to base64
    //     const response = await fetch("/img/spk_ascii.png");
    //     const blob = await response.blob();
    //     const base64Image = await convertBlobToBase64(blob);

    //     // Use IIP to display the image in the terminal
    //     // const imageSequence = `\x1b]1337;File=name=spk_ascii.png;size=42000;width=456px;height=301px;inline=1:${base64Image}\x07`;
    //     const imageSequence =
    //         "\u001b]1337;File=;inline=1:iVBORw0KGgoAAAANSUhEUgAAABAAAAAPBAMAAAAfXVIcAAAAD1BMVEV63/39//w5TVIZFhXDjXbHNiz1AAAARUlEQVR4nJTJUQ3AIAwG4aMzsBYD9FdQEfjXtJBiYPf0JYeHJKUTC8CShYNjaMwas4xoJNHrgKdo7H0x3ovTP3wBAAD//9u1Bcrd6KY0AAAAAElFTkSuQmCC\u0007\n"

    //     console.log(imageSequence);
    //     terminalInstance.value?.write(imageSequence);
    // }

    // // Helper function to convert blob to base64
    // function convertBlobToBase64(blob: Blob): Promise<string> {
    //     return new Promise((resolve, reject) => {
    //         const reader = new FileReader();
    //         reader.onloadend = () =>
    //             resolve((reader.result as string).split(",")[1]);
    //         reader.onerror = reject;
    //         reader.readAsDataURL(blob);
    //     });
    // }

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
        // await displayImage();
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

        if (!!userLoginCredentials.value.email) {
            return signUser();
        }

        if (selectedCommand.value === TerminalCommands.Login) {
            userLoginCredentials.value.email = input;

            terminalInstance.value?.writeln(
                terminalPromptsDict[TerminalPromptKeys.Password]
            );
            await silentReadLine();

            return loginCommand(userLoginCredentials.value.password);
        }

        selectedCommand.value = TerminalCommands.Login;
        readLine(terminalPromptsDict[TerminalPromptKeys.Email]);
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
                    terminalPromptsDict[TerminalPromptKeys.Password]
                );

                await silentReadLine(registerUserState.value);

                registerUserState.value = UserRegisterState.ConfirmPassword;

                return await register(userRegisterCredentials.value.password);

            case UserRegisterState.ConfirmPassword:
                terminalInstance.value?.writeln(
                    terminalPromptsDict[TerminalPromptKeys.ConfirmPassword]
                );

                await silentReadLine(registerUserState.value);

                const isPasswordValid = await checkPasswordValidity();

                if (!isPasswordValid) {
                    return await register(
                        userRegisterCredentials.value.password
                    );
                }

                registerUserState.value = UserRegisterState.Registering;
                return registerUser();

            default:
                selectedCommand.value = TerminalCommands.Register;
                registerUserState.value = UserRegisterState.Username;
                return readLine(
                    terminalPromptsDict[TerminalPromptKeys.Username]
                );
        }
    };

    const logoutCommand = (): void => {
        if (!user.value) {
            terminalInstance.value?.writeln("User is not logged in");
            return readLine();
        }

        logout();
        terminalInstance.value?.writeln("User logged out successfully");
    };

    const signUser = async () => {
        const reset = () => {
            selectedCommand.value = undefined;
            userLoginCredentials.value = { email: "", password: "" };
            readLine();
        };

        try {
            await login(userLoginCredentials.value);
            localEcho.println("User signed in successfully");
        } catch (error: any) {
            localEcho.println(
                errorMessagesDict[error.response.status] ?? "An error occurred"
            );
            console.error(error.response);
        } finally {
            reset();
        }
    };

    const registerUser = async () => {
        const reset = () => {
            selectedCommand.value = undefined;
            userRegisterCredentials.value = {
                email: "",
                password: "",
                passwordConfirmation: "",
                username: "",
            };
            readLine();
        };

        localEcho.println("Creating user...");

        try {
            await api.get("sanctum/csrf-cookie");

            await api.post("register", {
                email: userRegisterCredentials.value.email,
                password: userRegisterCredentials.value.password,
                name: userRegisterCredentials.value.username,
            });

            localEcho.println("User registered successfully, please sign in");

            reset();
        } catch (error: any) {
            localEcho.println(
                errorMessagesDict[error.response.status] ??
                    "An error occurred, try again"
            );
            console.error(error.response);

            reset();
        }
    };

    const help = () => {
        terminalInstance.value?.writeln("Available commands:");
        Object.values(TerminalCommands).forEach((command) => {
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
                if (!state) {
                    userLoginCredentials.value.password += data;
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

    const checkPasswordValidity = async (): Promise<boolean> => {
        const { password, passwordConfirmation } =
            userRegisterCredentials.value;

        if (password !== passwordConfirmation) {
            userRegisterCredentials.value.password = "";
            userRegisterCredentials.value.passwordConfirmation = "";

            registerUserState.value = UserRegisterState.Password;

            terminalInstance.value?.writeln(
                terminalPromptsDict[TerminalPromptKeys.BadPassword]
            );

            return false;
        }

        return true;
    };

    return {
        localEcho,
        terminalInstance,
        init,
        readLine,
    };
});
