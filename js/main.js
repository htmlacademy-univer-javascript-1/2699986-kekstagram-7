import { renderPictures } from './pictures.js';
import { getData } from './api.js';
import './form.js';

getData()
  .then((pictures) => {
    renderPictures(pictures);
  })
  .catch(() => {
    // Сообщение об ошибке (ТЗ)
    const errorTemplate = document.querySelector('#error').content.querySelector('.error');
    const errorElement = errorTemplate.cloneNode(true);
    document.body.appendChild(errorElement);
  });
