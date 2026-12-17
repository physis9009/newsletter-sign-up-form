const hint = document.getElementById('hint');
const email = document.getElementById('email');
const button = document.querySelector('.sign-up-form > form > button');
const mainForm = document.querySelector('main');
const successMessage = document.getElementById('success-message');
const refreshButton = document.querySelector('.success-message > button');
let errorShown = false;
let submitted = false;

button.addEventListener('click', (e) => {
    if (!email.validity.valid) {
        errorShown = true;
        email.style.borderColor = 'var(--red)';
        email.style.backgroundColor = 'var(--red-light)';
        email.style.color = 'var(--red)';
        hint.hidden = false;
    } else if (!submitted) {
        // 防止因自动刷新导致success page无法出现
        e.preventDefault();
        mainForm.hidden = true;
        successMessage.hidden = false;
        submitted = true;
    }
});

email.addEventListener('click', () => {
    if (errorShown) {
        errorShown = false;
        email.style.backgroundColor = 'var(--white)';
        email.style.borderColor = 'var(--grey)';
        email.style.color = 'var(--blue-800)';
        hint.hidden = true;
    }
});

// 这里用input事件而非change, 目的是在输入时style立刻变为正常状态
email.addEventListener('input', () => {
    if (errorShown) {
        errorShown = false;
        email.style.backgroundColor = 'var(--white)';
        email.style.borderColor = 'var(--grey)';
        email.style.color = 'var(--blue-800)';
        hint.hidden = true;
    }
});

refreshButton.addEventListener('click', () => {
    if (submitted) {
        successMessage.hidden = true;
        mainForm.hidden = false;
        submitted = false;
    }
});