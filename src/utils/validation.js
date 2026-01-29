export const validatePassword = (password) => {
    // Min 8 chars, Max 60 chars
    // At least one uppercase letter
    // At least one number
    // At least one special character
    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,60})/;
    return passwordRegex.test(password);
};

export const validateEmail = (email) => {
    // Strict Gmail validation as requested
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return emailRegex.test(email);
};

export const getPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#\$%\^&\*]/.test(password)) strength++;
    return strength; // 0-4
};
