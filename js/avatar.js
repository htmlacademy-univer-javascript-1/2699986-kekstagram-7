'use strict';

const FILE_TYPES = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
const fileChooser = document.querySelector('.img-upload__input');
const preview = document.querySelector('.img-upload__preview img');
const effectsPreviews = document.querySelectorAll('.effects__preview');

const initAvatar = () => {
  fileChooser.addEventListener('change', () => {
    const file = fileChooser.files[0];
    const fileName = file.name.toLowerCase();
    const matches = FILE_TYPES.some((it) => fileName.endsWith(it));

    if (matches) {
      const url = URL.createObjectURL(file);
      preview.src = url;
      effectsPreviews.forEach((item) => {
        item.style.backgroundImage = `url(${url})`;
      });
    }
  });
};

export { initAvatar };
