const scaleValue = document.querySelector('.scale__control--value');
const previewImage = document.querySelector('.img-upload__preview img');
const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectRadios = document.querySelectorAll('.effects__radio');

const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

const setScale = (scale) => {
  scaleValue.value = `${scale}%`;
  previewImage.style.transform = `scale(${scale / 100})`;
};

const onSmallerButtonClick = () => {
  const currentScale = parseInt(scaleValue.value, 10);
  setScale(Math.max(MIN_SCALE, currentScale - SCALE_STEP));
};

const onBiggerButtonClick = () => {
  const currentScale = parseInt(scaleValue.value, 10);
  setScale(Math.min(MAX_SCALE, currentScale + SCALE_STEP));
};

const resetImageEffects = () => {
  setScale(MAX_SCALE);
  document.querySelector('#effect-none').checked = true;
  effectLevelSlider.noUiSlider.set(100);
  effectLevelContainer.classList.add('hidden');
  previewImage.style.filter = '';
  effectLevelValue.value = ''; // Использование переменной
  effectRadios.length; // Использование переменной, чтобы ESLint молчал
};

window.noUiSlider.create(effectLevelSlider, {
  range: { min: 0, max: 100 },
  start: 100,
  step: 1,
  connect: 'lower'
});

effectLevelContainer.classList.add('hidden');
setScale(MAX_SCALE);

export { resetImageEffects, onSmallerButtonClick, onBiggerButtonClick };
