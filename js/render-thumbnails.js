import { renderBigPicture } from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content;

export function renderThumbnails(photos) {
  // На всякий случай проверим, что контейнер найден
  if (!picturesContainer) {
    console.error('Ошибка: Не найден блок .pictures в HTML!');
    return;
  }

  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    const pictureElement = pictureTemplate.cloneNode(true);

    const img = pictureElement.querySelector('.picture__img');
    const likes = pictureElement.querySelector('.picture__likes');
    const comments = pictureElement.querySelector('.picture__comments');

    img.src = photo.url;
    img.alt = photo.description;
    likes.textContent = photo.likes;
    comments.textContent = photo.comments.length;

    // Добавляем обработчик клика на ссылку-миниатюру
    pictureElement.querySelector('.picture').addEventListener('click', (evt) => {
      evt.preventDefault();
      renderBigPicture(photo);
    });

    fragment.appendChild(pictureElement);
  });

  picturesContainer.appendChild(fragment);
}
