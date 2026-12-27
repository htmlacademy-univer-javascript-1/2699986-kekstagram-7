import { sendData } from './api.js';
const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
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

const closeUploadForm = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();
  fileInput.value = '';
  pristine.reset();
};

cancelButton.addEventListener('click', () => closeUploadForm());

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  if (pristine.validate()) {
    const submitButton = uploadForm.querySelector('#upload-submit');
    submitButton.disabled = true;
    fetch('https://29.javascript.htmlacademy.pro/kekstagram', {
      method: 'POST',
      body: new FormData(uploadForm),
    })
      .then((response) => {
        if (response.ok) {
          closeUploadForm();
        } else {
          throw new Error();
        }
      })
      .catch(() => { /* сообщение об ошибке */ })
      .finally(() => { submitButton.disabled = false; });
  }
});
