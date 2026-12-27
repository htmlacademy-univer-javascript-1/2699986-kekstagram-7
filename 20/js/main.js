import { renderPictures } from './pictures.js';
import { getData } from './api.js';
import './form.js';

getData(
  (pictures) => renderPictures(pictures),
  () => {
    const errorTemplate = document.querySelector('#error').content.querySelector('.error');
    const errorElement = errorTemplate.cloneNode(true);
    document.body.appendChild(errorElement);
  }
);

