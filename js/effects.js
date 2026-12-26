const scaleValue = document.querySelector('.scale__control--value');
const smallerButton = document.querySelector('.scale__control--smaller');
const biggerButton = document.querySelector('.scale__control--bigger');
const previewImage = document.querySelector('.img-upload__preview img');

const effectLevelContainer = document.querySelector('.img-upload__effect-level');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectRadios = document.querySelectorAll('.effects__radio');

const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;

const effects = {
  chrome: {
    min: 0,
    max: 1,
    step: 0.1,
    getFilter: (value) => `grayscale(${value})`
  },
  sepia: {
    min: 0,
    max: 1,
    step: 0.1,
    getFilter: (value) => `sepia(${value})`
  },
  marvin: {
    min: 0,
    max: 100,
    step: 1,
    getFilter: (value) => `invert(${value}%)`
  },
  phobos: {
    min: 0,
    max: 3,
    step: 0.1,
    getFilter: (value) => `blur(${value}px)`
  },
  heat: {
    min: 1,
    max: 3,
    step: 0.1,
    getFilter: (value) => `brightness(${value})`
  }
};

const setScale = (scale) => {
  scaleValue.value = `${scale}%`;
  previewImage.style.transform = `scale(${scale / 100})`;
};

const onSmallerButtonClick = () => {
  const currentScale = Number.parseInt(scaleValue.value, 10);
  setScale(Math.max(MIN_SCALE, currentScale - SCALE_STEP));
};

const onBiggerButtonClick = () => {
  const currentScale = Number.parseInt(scaleValue.value, 10);
  setScale(Math.min(MAX_SCALE, currentScale + SCALE_STEP));
};

const updateEffect = (effectName, value) => {
  const effect = effects[effectName];

  effectLevelValue.value = value;
  previewImage.style.filter = effect.getFilter(value);
};

const resetImageEffects = () => {
  setScale(MAX_SCALE);

  const originalEffect = document.querySelector('#effect-none');
  originalEffect.checked = true;

  effectLevelSlider.noUiSlider.updateOptions({
    range: {
      min: 0,
      max: 100
    },
    step: 1
  });

  effectLevelSlider.noUiSlider.set(100);
  effectLevelContainer.classList.add('hidden');
  effectLevelValue.value = '';
  previewImage.style.filter = '';
};

window.noUiSlider.create(effectLevelSlider, {
  range: {
    min: 0,
    max: 100
  },
  start: 100,
  step: 1,
  connect: 'lower'
});

effectLevelContainer.classList.add('hidden');
setScale(MAX_SCALE);

effectLevelSlider.noUiSlider.on('update', (values, handle) => {
  const selectedEffect = document.querySelector('.effects__radio:checked').value;

  if (selectedEffect !== 'none') {
    updateEffect(selectedEffect, Number(values[handle]));
  }
});

smallerButton.addEventListener('click', onSmallerButtonClick);
biggerButton.addEventListener('click', onBiggerButtonClick);

effectRadios.forEach((radio) => {
  radio.addEventListener('change', () => {
    const effectName = radio.value;

    if (effectName === 'none') {
      resetImageEffects();
      return;
    }

    const effect = effects[effectName];

    effectLevelSlider.noUiSlider.updateOptions({
      range: {
        min: effect.min,
        max: effect.max
      },
      step: effect.step
    });

    effectLevelContainer.classList.remove('hidden');
    effectLevelSlider.noUiSlider.set(effect.max);
  });
});

export { resetImageEffects, onSmallerButtonClick, onBiggerButtonClick };
