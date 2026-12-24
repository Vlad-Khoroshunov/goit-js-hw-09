import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';
import closeIcon from '../img/close.svg?raw';
import prevIcon from '../img/prev.svg?raw';
import nextIcon from '../img/next.svg?raw';

const descriptions = [
  'Team sketching wireframes on paper',
  'Hand holding a light bulb',
  'Phone, cactus and coffee on a white table',
  'Meeting room with a wooden table',
  'Bright office with pendant lamps',
  'Open space office full of people',
  'Laptop, coffee and magnifying glass',
  'Person in a yellow sweater typing',
  'Speaker presenting to colleagues',
];

const images = descriptions.map((description, index) => ({
  preview: new URL(`../img/gallery-${index + 1}-small.jpg`, import.meta.url)
    .href,
  original: new URL(`../img/gallery-${index + 1}-large.jpg`, import.meta.url)
    .href,
  description,
}));

const gallery = document.querySelector('.gallery');

gallery.innerHTML = images
  .map(
    ({ preview, original, description }) => `
      <li class="gallery-item">
        <a class="gallery-link" href="${original}" data-description="${description}">
          <img class="gallery-image" src="${preview}" alt="${description}" />
        </a>
      </li>`
  )
  .join('');

const lightbox = GLightbox({
  selector: '.gallery-link',
  loop: true,
  svg: { close: closeIcon, prev: prevIcon, next: nextIcon },
});
