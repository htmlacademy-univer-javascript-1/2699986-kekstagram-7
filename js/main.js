'use strict';

import { renderPictures } from './pictures.js';
import { getData } from './api.js';
import { debounce } from './functions.js';
import './form.js';

const filtersContainer = document.querySelector('.img-filters');
let loadedPictures = [];

const applyFilter = (filterId) => {
  let filteredPictures = [...loadedPictures];
  
  if (filterId === 'filter-random') {
    filteredPictures = [...loadedPictures].sort(() => 0.5 - Math.random()).slice(0, 10);
  } else if (filterId === 'filter-discussed') {
    filteredPictures = [...loadedPictures].sort((a, b) => b.comments.length - a.comments.length);
  }
  
  const pictures = document.querySelectorAll('.picture');
  pictures.forEach((pic) => pic.remove());
  
  renderPictures(filteredPictures);
};

const onFilterClick = (evt) => {
  if (!evt.target.classList.contains('img-filters__button')) {
    return;
  }
  
  const activeBtn = filtersContainer.querySelector('.img-filters__button--active');
  activeBtn.classList.remove('img-filters__button--active');
  evt.target.classList.add('img-filters__button--active');
  
  applyFilter(evt.target.id);
};

filtersContainer.addEventListener('click', debounce(onFilterClick, 500));

getData()
  .then((data) => {
    loadedPictures = data;
    renderPictures(loadedPictures);
    filtersContainer.classList.remove('img-filters--inactive');
  })
  .catch(() => {
    const errorTemplate = document.querySelector('#error').content.querySelector('.error');
    const errorElement = errorTemplate.cloneNode(true);
    document.body.appendChild(errorElement);
  });
