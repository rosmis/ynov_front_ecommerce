export enum TerminalCommands {
    Login = "login",
    Logout = "logout",
    Register = "register",
    Clear = "clear",
    help = "help",
    Otp = "otp",
    ResetPassword = "reset-password",
}

export enum TerminalPromptKeys {
    Email = "email",
    Password = "password",
    Default = "default",
    ChoosePassword = "choosePassword",
    ConfirmPassword = "confirmPassword",
    EmptyUsername = "invalidUsername",
    BadPassword = "badPassword",
    OtpConfirmation = "otpConfirmation",
    OtpBadFormat = "otpBadFormat",
    Username = "username",
    OtpResetPassword = "otpResetPassword",
    OtpCorrectResetPassword = "otpCorrectResetPassword",
    PasswordResetSuccess = "passwordResetSuccess",
}

export enum UserRegisterState {
    Email = "email",
    Username = "username",
    Password = "password",
    ConfirmPassword = "confirmPassword",
    OtpConfirmation = "otpConfirmation",
    Registering = "registering",
}

export enum UserResetPasswordState {
    Email = "email",
    OtpConfirmation = "otpConfirmation",
    Password = "password",
    ConfirmPassword = "confirmPassword",
}

export enum UserLoginState {
    Email = "email",
    Password = "password",
    OtpConfirmation = "otpConfirmation",
    LoggingIn = "loggingIn",
}

export interface UserResetPasswordCredentials {
    email: string;
    password: string;
    passwordConfirmation: string;
    otp?: number;
}

export interface UserRegisterCredentials {
    username: string;
    email: string;
    password: string;
    passwordConfirmation: string;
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
    [TerminalPromptKeys.ChoosePassword]: "Choose your password: ",
    [TerminalPromptKeys.ConfirmPassword]: "Confirm your password: ",
    [TerminalPromptKeys.OtpConfirmation]:
        "User registered successfully, please enter the OTP sent to your email: ",
    [TerminalPromptKeys.OtpBadFormat]: "Invalid OTP format, please try again",
    [TerminalPromptKeys.BadPassword]: "Passwords do not match",
    [TerminalPromptKeys.Default]: "~$ ",
    [TerminalPromptKeys.Username]: "Your username: ",
    [TerminalPromptKeys.OtpResetPassword]:
        "Please enter the OTP sent to your email: ",
    [TerminalPromptKeys.OtpCorrectResetPassword]:
        "OTP is correct, please enter your new password: ",
    [TerminalPromptKeys.PasswordResetSuccess]: "Password reset successfully, please login",
    [TerminalPromptKeys.EmptyUsername]: "Empty username, please try again: ",
};

export const errorMessagesDict: Record<number, string> = {
    401: "Invalid credentials",
    422: "Invalid input format",
};
