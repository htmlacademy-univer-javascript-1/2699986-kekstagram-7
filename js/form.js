import { resetImageEffects } from './effects.js'; 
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
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});
