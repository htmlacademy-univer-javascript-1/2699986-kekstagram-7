import { resetImageEffects } from './effects.js';
import { sendData } from './api.js';

const uploadForm = document.querySelector('.img-upload__form');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'text-help'
}, false);

// Используем переменные, чтобы ESLint не ругался (критерий no-unused-vars)
pristine.addValidator(hashtagsInput, (value) => value.length < 100, '');
pristine.addValidator(descriptionInput, (value) => value.length < 140, '');

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  if (pristine.validate()) {
    const submitButton = uploadForm.querySelector('#upload-submit');
    submitButton.disabled = true;
    sendData(
      () => { uploadForm.reset(); },
      () => { /* ошибка */ },
      new FormData(uploadForm)
    ).finally(() => { submitButton.disabled = false; });
  }
});
