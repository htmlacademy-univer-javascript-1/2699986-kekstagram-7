'use strict';

const checkStringLength = (string, maxLength) => string.length <= maxLength;

const isPalindrome = (string) => {
  const normalizedString = string.toLowerCase().replace(/\s/g, '');
  const reversedString = normalizedString.split('').reverse().join('');
  return normalizedString === reversedString;
};

const getDigits = (value) => {
  const digits = String(value).replace(/\D/g, '');
  return digits === '' ? NaN : parseInt(digits, 10);
};

const debounce = (callback, timeoutDelay = 500) => {
  let timeoutId;
  return (...rest) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback.apply(this, rest), timeoutDelay);
  };
};

export { checkStringLength, isPalindrome, getDigits, debounce };
