const photoDescriptions = [
  'Прогулка в солнечный день',
  'Красивый вид из окна',
  'Новый снимок из поездки',
  'Немного летнего настроения',
  'Вечерняя прогулка'
];

const commentMessages = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const commentNames = [
  'Артём',
  'Мария',
  'Иван',
  'Анна',
  'Дмитрий',
  'Ольга'
];

let commentId = 0;

const getRandomInteger = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomArrayElement = (elements) =>
  elements[getRandomInteger(0, elements.length - 1)];

const createComment = () => {
  commentId += 1;

  const messageParts = [getRandomArrayElement(commentMessages)];

  if (getRandomInteger(1, 2) === 2) {
    let secondMessage = getRandomArrayElement(commentMessages);

    while (secondMessage === messageParts[0]) {
      secondMessage = getRandomArrayElement(commentMessages);
    }

    messageParts.push(secondMessage);
  }

  return {
    id: commentId,
    avatar: 'img/avatar-' + getRandomInteger(1, 6) + '.svg',
    message: messageParts.join(' '),
    name: getRandomArrayElement(commentNames)
  };
};

const createPhotoDescription = (id) => {
  const comments = [];
  const commentsCount = getRandomInteger(0, 30);

  for (let i = 0; i < commentsCount; i += 1) {
    comments.push(createComment());
  }

  return {
    id: id,
    url: 'photos/' + id + '.jpg',
    description: getRandomArrayElement(photoDescriptions),
    likes: getRandomInteger(15, 200),
    comments: comments
  };
};

const photos = [];

for (let i = 1; i <= 25; i += 1) {
  photos.push(createPhotoDescription(i));
}

window.photos = photos;