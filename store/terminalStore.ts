import type { Terminal } from "@xterm/xterm";
import LocalEchoController from "local-echo";
import { TerminalCommands, TerminalPromptKeys } from "~/types/terminalTypes";

const terminalPromptsDict = {
    [TerminalPromptKeys.Email]: "Your email: ",
    [TerminalPromptKeys.Password]: "Your password: ",
    [TerminalPromptKeys.ConfirmPassword]: "Confirm your password: ",
    [TerminalPromptKeys.BadPassword]: "Passwords do not match",
    [TerminalPromptKeys.Default]: "~$ ",
};

const errorMessagesDict: Record<number, string> = {
    401: "Invalid credentials",
    422: "Invalid input format",
};

export const useTerminalStore = defineStore("terminal", () => {
    const { login } = useSanctumAuth();

    const localEcho = new LocalEchoController();
    const terminalInstance = ref<Terminal | null>(null);

    const commandHandlers: {
        [key in TerminalCommands]: (input: string) => void;
    } = {
        [TerminalCommands.Login]: (input: string) => loginCommand(input),
        [TerminalCommands.Logout]: (_input: string) => "TODO",
        [TerminalCommands.Register]: (input: string) => register(input),
        [TerminalCommands.Clear]: (_input: string) => {
            terminalInstance.value?.clear();
            readLine();
        },
    };

    const userLoginCredentials = ref<{ email: string; password: string }>({
        email: "",
        password: "",
    });
    const userRegisterCredentials = ref<{
        email: string;
        password: string;
        passwordConfirmation: string;
    }>({
        email: "",
        password: "",
        passwordConfirmation: "",
    });
    const selectedCommand = ref<TerminalCommands | null>(null);

    const init = (terminal: Terminal) => {
        terminal.loadAddon(localEcho);
        terminalInstance.value = terminal;
    };

    const readLine = (prompt?: string) => {
        localEcho.read(prompt ?? "~$ ").then((input: string) => {
            // If a command is already selected, execute it
            if (selectedCommand.value)
                return commandHandlers[selectedCommand.value](input);

            if (input in commandHandlers)
                return commandHandlers[input as TerminalCommands](input);

            localEcho.println(`Command not found: ${input}`);
            readLine();
        });
    };

    const loginCommand = (input: string) => {
        if (!!userLoginCredentials.value.email) {
            userLoginCredentials.value.password = input;
            return signUser();
        }

        if (selectedCommand.value === TerminalCommands.Login) {
            userLoginCredentials.value.email = input;

            return readLine(terminalPromptsDict[TerminalPromptKeys.Password]);
        }

        selectedCommand.value = TerminalCommands.Login;
        readLine(terminalPromptsDict[TerminalPromptKeys.Email]);
    };

    const register = (input: string) => {
        // TODO implement otp verification
        if (
            !!userRegisterCredentials.value.email &&
            !!userRegisterCredentials.value.password
        ) {
            userRegisterCredentials.value.passwordConfirmation = input;

            const { password, passwordConfirmation } =
                userRegisterCredentials.value;

            if (password !== passwordConfirmation) {
                userRegisterCredentials.value.password = "";
                userRegisterCredentials.value.passwordConfirmation = "";

                readLine(
                    `${terminalPromptsDict[TerminalPromptKeys.BadPassword]} \n`
                );
                return readLine(
                    terminalPromptsDict[TerminalPromptKeys.Password]
                );
            }

            return console.log("Registering user...");
        }

        if (!!userRegisterCredentials.value.email) {
            userRegisterCredentials.value.password = input;
            return readLine(
                terminalPromptsDict[TerminalPromptKeys.ConfirmPassword]
            );
        }

        if (selectedCommand.value === TerminalCommands.Register) {
            userRegisterCredentials.value.email = input;
            return readLine(terminalPromptsDict[TerminalPromptKeys.Password]);
        }

        selectedCommand.value = TerminalCommands.Register;
        readLine(terminalPromptsDict[TerminalPromptKeys.Email]);
    };

    const signUser = async () => {
        const reset = () => {
            selectedCommand.value = null;
            userLoginCredentials.value = { email: "", password: "" };
            readLine();
        };

        try {
            await login(userLoginCredentials.value);
            localEcho.println("User signed in successfully");

            reset();
        } catch (error: any) {
            localEcho.println(
                errorMessagesDict[error.response.status] ?? "An error occurred"
            );
            console.error(error.response);

            reset();
        }
    };

    return {
        localEcho,
        init,
        readLine,
    };
});
