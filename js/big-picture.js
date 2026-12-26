const bigPicture = document.querySelector('.big-picture');
const socialComments = bigPicture.querySelector('.social__comments');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const socialCaption = bigPicture.querySelector('.social__caption');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let commentsShown = 0;
let currentComments = [];

const renderComments = () => {
  commentsShown += 5; // Показываем по 5 штук
  if (commentsShown >= currentComments.length) {
    commentsLoader.classList.add('hidden');
    commentsShown = currentComments.length;
  } else {
    commentsLoader.classList.remove('hidden');
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < commentsShown; i++) {
    const comment = currentComments[i];
    const item = document.createElement('li');
    item.className = 'social__comment';
    item.innerHTML = `<img class="social__picture" src="${comment.avatar}" alt="${comment.name}" width="35" height="35"><p class="social__text">${comment.message}</p>`;
    fragment.appendChild(item);
  }
  socialComments.innerHTML = '';
  socialComments.appendChild(fragment);
  commentCountBlock.textContent = `${commentsShown} из ${currentComments.length} комментариев`;
};

const openBigPicture = (picture) => {
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  bigPictureImage.src = picture.url;
  likesCount.textContent = picture.likes;
  socialCaption.textContent = picture.description;
  currentComments = picture.comments;
  commentsShown = 0;
  renderComments();
};

commentsLoader.addEventListener('click', renderComments);
closeButton.addEventListener('click', () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
});

export { openBigPicture };
