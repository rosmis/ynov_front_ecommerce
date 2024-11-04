export enum TerminalCommands {
    Login = "login",
    Logout = "logout",
    Register = "register",
    Clear = "clear",
    help = "help",
    Otp = "otp",
}

export enum TerminalPromptKeys {
    Email = "email",
    Password = "password",
    Default = "default",
    ConfirmPassword = "confirmPassword",
    BadPassword = "badPassword",
    OtpConfirmation = "otpConfirmation",
    OtpBadFormat = "otpBadFormat",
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

export enum UserLoginState {
    Email = "email",
    Password = "password",
    OtpConfirmation = "otpConfirmation",
    LoggingIn = "loggingIn",
}

export interface UserRegisterCredentials {
    email: string;
    password: string;
    passwordConfirmation: string;
    username: string;
}

export enum UserLoginErrors {
    OtpExpiredException = "otpExpiredException",
    EmailNotVerifiedException = "emailNotVerifiedException",
}

export const userLoginOtpErrorsDict = {
    [UserLoginErrors.OtpExpiredException]:
        "OTP has expired. Please enter the new OTP sent to your email: ",
    [UserLoginErrors.EmailNotVerifiedException]:
        "Email is not verified. Please enter the OTP sent to your email: ",
};

export const terminalPromptsDict = {
    [TerminalPromptKeys.Email]: "Your email: ",
    [TerminalPromptKeys.Password]: "Your password: ",
    [TerminalPromptKeys.ConfirmPassword]: "Confirm your password: ",
    [TerminalPromptKeys.OtpConfirmation]:
        "User registered successfully, please enter the OTP sent to your email: ",
    [TerminalPromptKeys.OtpBadFormat]: "Invalid OTP format, please try again",
    [TerminalPromptKeys.BadPassword]: "Passwords do not match",
    [TerminalPromptKeys.Default]: "~$ ",
    [TerminalPromptKeys.Username]: "Your username: ",
};

export const errorMessagesDict: Record<number, string> = {
    401: "Invalid credentials",
    422: "Invalid input format",
};
