export enum TerminalCommands {
    Login = "login",
    Logout = "logout",
    Register = "register",
    Clear = "clear",
    help = "help",
}

export enum TerminalPromptKeys {
    Email = "email",
    Password = "password",
    Default = "default",
    ConfirmPassword = "confirmPassword",
    BadPassword = "badPassword",
    OtpConfirmation = "otpConfirmation",
    Username = "username",
}

export enum UserRegisterState {
    Email = "email",
    Username = "username",
    Password = "password",
    ConfirmPassword = "confirmPassword",
    OtpConfirmation = "otpConfirmation",
    Registering = "registering",
}
