'use strict';

import { resetImageEffects, onSmallerButtonClick, onBiggerButtonClick } from './effects.js';

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const overlay = uploadForm.querySelector('.img-upload__overlay');
const cancelButton = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');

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

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

pristine.addValidator(
  hashtagsInput,
  (value) => getHashtags(value).every((tag) => /^#[a-zа-яё0-9]{1,19}$/i.test(tag)),
  'Хэш-тег должен начинаться с # и содержать только буквы и цифры'
);

pristine.addValidator(
  hashtagsInput,
  (value) => getHashtags(value).length <= 5,
  'Нельзя указать больше пяти хэш-тегов'
);

pristine.addValidator(
  hashtagsInput,
  (value) => {
    const hashtags = getHashtags(value).map((tag) => tag.toLowerCase());
    return new Set(hashtags).size === hashtags.length;
  },
  'Один и тот же хэш-тег нельзя указать дважды'
);

pristine.addValidator(
  descriptionInput,
  (value) => value.length <= 140,
  'Комментарий не должен быть длиннее 140 символов'
);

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

const onDocumentKeydown = (evt) => {
  if (evt.key !== 'Escape' || overlay.classList.contains('hidden')) {
    return;
  }

  if (
    document.activeElement === hashtagsInput ||
    document.activeElement === descriptionInput
  ) {
    return;
  }

  closeUploadForm();
};

fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    const file = fileInput.files[0];
    document.querySelector('.img-upload__preview img').src = URL.createObjectURL(file);
    resetImageEffects();
    overlay.classList.remove('hidden');
    document.body.classList.add('modal-open');
  }
});

cancelButton.addEventListener('click', (evt) => {
  evt.preventDefault();
  closeUploadForm();
});

document.addEventListener('keydown', onDocumentKeydown);

uploadForm.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    const submitButton = uploadForm.querySelector('#upload-submit');
    submitButton.disabled = true;

    const formData = new FormData(uploadForm);

    fetch('https://29.javascript.htmlacademy.pro/kekstagram', {
      method: 'POST',
      body: formData,
    })
      .then((response) => {
        if (response.ok) {
          closeUploadForm();
          showMessage('success');
        } else {
          showMessage('error');
        }
      })
      .catch(() => {
        showMessage('error');
      })
      .finally(() => {
        submitButton.disabled = false;
      });
  }
});
