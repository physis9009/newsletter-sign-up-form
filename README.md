# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv).

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if the field is left empty or the email is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Links

- Live Site URL: https://physis9009.github.io/newsletter-sign-up-form/

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Vanilla JavaScript

### What I learned

- Calling `e.preventDefault()` to prevent the form from auto-refreshing so the success page can be shown.
- Using the `input` event instead of `change` so the error style resets immediately while typing.
- Customizing the list marker with `::marker` and `content: url(...)`.

```js
} else if (!submitted) {
  // 防止因自动刷新导致success page无法出现
  e.preventDefault();
  mainForm.hidden = true;
  successMessage.hidden = false;
  submitted = true;
}

// 这里用input事件而非change, 目的是在输入时style立刻变为正常状态
email.addEventListener('input', () => { /* ... */ });
```

```css
/* 定制li前marker的样式 */
.sign-up-form > ul > li::marker {
  content: url("./assets/images/icon-list.svg");
}
```
