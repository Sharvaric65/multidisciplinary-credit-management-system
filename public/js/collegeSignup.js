const passwordInput = document.getElementById('password');
const passwordRequirements = document.getElementById('password-requirements');

if (passwordInput && passwordRequirements) {
    passwordInput.addEventListener('focus', () => {
        passwordRequirements.style.display = 'block';
    });

    passwordInput.addEventListener('blur', () => {
        passwordRequirements.style.display = 'none';
    });
}