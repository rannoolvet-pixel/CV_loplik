const images = ['1.jpg', '2.jpg', '3.jpg',];
const targetImage = document.querySelector('.profile-Image img');

let index = 0;

if (targetImage) {
  targetImage.style.cursor = 'pointer';

  targetImage.addEventListener('click', () => {
    index = (index + 1) % images.length;
    targetImage.src = 'Images/' + images[index];
  });
} 