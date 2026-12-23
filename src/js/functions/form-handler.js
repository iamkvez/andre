const form = document.querySelector('.feedback__form');
const successMessage = document.querySelector('.feedback__form-success');

form.addEventListener('submit', (event) => {
    event.preventDefault();
    successMessage.classList.add('feedback__form-success--active');
})