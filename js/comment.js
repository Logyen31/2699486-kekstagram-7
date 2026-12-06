import { getRandomInteger, getRandomItem } from './utils.js';
import { NAMES, MESSAGES } from './data.js';

let commentIdCounter = 1;

function createComment() {
  const sentencesCount = getRandomInteger(1, 2);
  let message = '';

  if (sentencesCount === 1) {
    message = getRandomItem(MESSAGES);
  } else {
    const firstSentence = getRandomItem(MESSAGES);
    let secondSentence = getRandomItem(MESSAGES);
    while (firstSentence === secondSentence) {
      secondSentence = getRandomItem(MESSAGES);
    }
    message = `${firstSentence} ${secondSentence}`;
  }

  return {
    id: commentIdCounter++,
    avatar: `img/avatar-${getRandomInteger(1, 6)}.svg`,
    message,
    name: getRandomItem(NAMES)
  };
}

export function createComments() {
  const commentsCount = getRandomInteger(0, 30);
  const comments = [];
  for (let i = 0; i < commentsCount; i++) {
    comments.push(createComment());
  }
  return comments;
}
