import type { Terminal } from "@xterm/xterm";
import LocalEchoController from "local-echo";
import { TerminalCommands, TerminalPromptKeys } from "~/types/terminalTypes";

const terminalPromptsDict = {
    [TerminalPromptKeys.Email]: "Your email: ",
    [TerminalPromptKeys.Password]: "Your password: ",
    [TerminalPromptKeys.Default]: "~$ ",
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
        [TerminalCommands.Register]: (_input: string) => "TODO",
        [TerminalCommands.Clear]: (_input: string) =>
            terminalInstance.value?.clear(),
    };

    const userCredentials = ref<{ email: string; password: string }>({
        email: "",
        password: "",
    });
    const selectedCommand = ref<TerminalCommands | null>(null);

    const init = (terminal: Terminal) => {
        terminal.loadAddon(localEcho);
        terminalInstance.value = terminal;
    };

    const readLine = (prompt?: string) => {
        localEcho.read(prompt ?? "~$ ").then((input: string) => {
            // If a command is selected, execute it
            if (selectedCommand.value)
                return commandHandlers[selectedCommand.value](input);

            switch (input) {
                case TerminalCommands.Login:
                    return loginCommand(input);
                case TerminalCommands.Clear:
                    // localEcho.history.entries = [];

                    commandHandlers[TerminalCommands.Clear](input);
                    return readLine();
                default:
                    localEcho.println(`Command not found: ${input}`);
                    readLine();
                    break;
            }
        });
    };

    const loginCommand = (input: string) => {
        if (!!userCredentials.value.email) {
            userCredentials.value.password = input;
            login(userCredentials.value);
            return readLine();
        }

        if (selectedCommand.value === TerminalCommands.Login) {
            userCredentials.value.email = input;

            return readLine(terminalPromptsDict[TerminalPromptKeys.Password]);
        }

        selectedCommand.value = TerminalCommands.Login;
        readLine(terminalPromptsDict[TerminalPromptKeys.Email]);
    };

    const signUser = async () => {
        const reset = () => {
            selectedCommand.value = null;
            userCredentials.value = { email: "", password: "" };
            readLine();
        };

        try {
            await login(userCredentials.value);
            localEcho.println("User signed in successfully");

            reset();
        } catch (error) {
            localEcho.println("An error occurred while signing in");
            reset();
            console.error(error);
        }
    };

    return {
        localEcho,
        init,
        readLine,
    };
});
