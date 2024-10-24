import XTerm, { Terminal } from "@xterm/xterm";

/**
 * Returns a terminal instance based on the environment.
 * This is because of an issue of ESM export
 * @see https://github.com/xtermjs/xterm.js/discussions/5183
 */
export const useTerminal = (): Terminal => {
    const config = useRuntimeConfig();
    const terminalOptions = {
        cols: 96,
        rows: 27,
    };

    if (config.public.appEnv === "development") {
        const term = new Terminal(terminalOptions);

        return term;
    }

    const term = new XTerm.Terminal(terminalOptions);

    return term;
};
