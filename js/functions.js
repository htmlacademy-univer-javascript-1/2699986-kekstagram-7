const checkStringLength = function (string, maxLength) {
  return string.length <= maxLength;
};

const isPalindrome = function (string) {
  const normalizedString = string.toLowerCase().replace(/\s/g, '');
  const reversedString = normalizedString.split('').reverse().join('');

  return normalizedString === reversedString;
};

const getDigits = function (value) {
  const digits = String(value).replace(/\D/g, '');

  if (digits === '') {
    return NaN;
  }

  return parseInt(digits, 10);
};

window.checkStringLength = checkStringLength;
window.isPalindrome = isPalindrome;
window.getDigits = getDigits;
