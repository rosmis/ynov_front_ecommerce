import type { Terminal } from "@xterm/xterm";
import LocalEchoController from "local-echo";
import { TerminalCommands } from "~/types/terminalTypes";

export const useTerminalStore = defineStore("terminal", () => {
    const localEcho = new LocalEchoController();
    const terminalInstance = ref<Terminal | null>(null);

    const userCredentials = ref<{ email: string; password: string }>({
        email: "",
        password: "",
    });
    const selectedCommand = ref<TerminalCommands | null>(null);

    const init = (terminal: Terminal) => {
        terminal.loadAddon(localEcho);
        terminalInstance.value = terminal;
    };

    const readLine = () => {
        localEcho.read("~$ ").then((input: string) => {
            switch (input) {
                case TerminalCommands.Login:
                    return login(input);
                case TerminalCommands.Clear:
                    // localEcho.history.entries = [];
                    return terminalInstance.value?.clear();
                default:
                    break;
            }

            console.log("here", localEcho);
            localEcho.println("You typed: '" + input + "'");
            readLine();
        });
    };

    const login = (input: string) => {
        if (selectedCommand.value === TerminalCommands.Login) {
            localEcho.print("Your password: ");
            userCredentials.value.email = input;
            console.log("login2");
            readLine();
            return;
        }

        localEcho.print("Your email: ");
        selectedCommand.value = TerminalCommands.Login;
        console.log("login");

        readLine();
    };

    return {
        localEcho,
        init,
        readLine,
    };
});
