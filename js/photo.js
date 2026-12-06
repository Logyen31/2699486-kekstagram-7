import { getRandomInteger, getRandomItem } from './utils.js';
import { DESCRIPTIONS } from './data.js';
import { createComments } from './comment.js';

function createPhoto(id) {
  return {
    id,
    url: `photos/${id}.jpg`,
    description: getRandomItem(DESCRIPTIONS),
    likes: getRandomInteger(15, 200),
    comments: createComments()
  };
}

export function generatePhotos() {
  const photos = [];
  for (let i = 1; i <= 25; i++) {
    photos.push(createPhoto(i));
  }
  return photos;
}
