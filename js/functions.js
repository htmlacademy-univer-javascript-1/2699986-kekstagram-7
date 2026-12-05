var checkStringLength = function (string, maxLength) {
  return string.length <= maxLength;
};

var isPalindrome = function (string) {
  var normalizedString = string.toLowerCase().replace(/\s/g, '');
  var reversedString = normalizedString.split('').reverse().join('');

  return normalizedString === reversedString;
};

var getDigits = function (value) {
  var digits = String(value).replace(/\D/g, '');

  if (digits === '') {
    return NaN;
  }

  return parseInt(digits, 10);
};

// Проверка длины строки
console.log(checkStringLength('проверяемая строка', 20)); // true
console.log(checkStringLength('проверяемая строка', 18)); // true
console.log(checkStringLength('проверяемая строка', 10)); // false

// Проверка палиндрома
console.log(isPalindrome('топот')); // true
console.log(isPalindrome('ДовОд')); // true
console.log(isPalindrome('Кекс')); // false
console.log(isPalindrome('Лёша на полке клопа нашёл')); // true

// Извлечение цифр
console.log(getDigits('2023 год')); // 2023
console.log(getDigits('ECMAScript 2022')); // 2022
console.log(getDigits('1 кефир, 0.5 батона')); // 105
console.log(getDigits('агент 007')); // 7
console.log(getDigits('а я томат')); // NaN
console.log(getDigits(2023)); // 2023
console.log(getDigits(-1)); // 1
console.log(getDigits(1.5)); // 15