
import { resetImageEffects } from './effects.js';
import { sendData } from './api.js';

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');

initAvatar();

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

const pristine = new window.Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'has-danger',
  successClass: 'has-success',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'text-help'
}, false);

const showMessage = (type) => {
  const template = document.querySelector(`#${type}`).content.querySelector(`.${type}`);
  const messageElement = template.cloneNode(true);
  messageElement.addEventListener('click', (evt) => {
    if (evt.target.className === type || evt.target.classList.contains(`${type}__button`)) {
      messageElement.remove();
    }
  });
  document.addEventListener('keydown', (evt) => {
    if (evt.key === 'Escape') {
      messageElement.remove();
    }
  }, { once: true });
  document.body.appendChild(messageElement);
};

const closeUploadForm = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  uploadForm.reset();

  fileInput.value = '';
  pristine.reset();
  resetImageEffects();
};

fileInput.addEventListener('change', () => {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
});

cancelButton.addEventListener('click', closeUploadForm);

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();
  if (pristine.validate()) {
    const submitButton = uploadForm.querySelector('#upload-submit');
    submitButton.disabled = true;
    sendData(
      () => {
        closeUploadForm();
        showMessage('success');
      },
      () => {
        showMessage('error');
      },
      new FormData(uploadForm)
    ).finally(() => {
      submitButton.disabled = false;
    });
  }

});

cancelButton.addEventListener('click', closeUploadForm);
