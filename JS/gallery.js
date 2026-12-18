// ЛР №7, завдання 1: галерея зображень з модальним вікном basicLightbox
// Автор: Соколан Валерій, ІК-43

const images = [
  { preview: 'images/preview-1.svg', original: 'images/original-1.svg', description: 'Світанок над горами' },
  { preview: 'images/preview-2.svg', original: 'images/original-2.svg', description: 'Ліс у тумані' },
  { preview: 'images/preview-3.svg', original: 'images/original-3.svg', description: 'Морський берег' },
  { preview: 'images/preview-4.svg', original: 'images/original-4.svg', description: 'Нічне місто' },
  { preview: 'images/preview-5.svg', original: 'images/original-5.svg', description: 'Осінній парк' },
  { preview: 'images/preview-6.svg', original: 'images/original-6.svg', description: 'Озеро взимку' },
  { preview: 'images/preview-7.svg', original: 'images/original-7.svg', description: 'Лавандове поле' },
  { preview: 'images/preview-8.svg', original: 'images/original-8.svg', description: 'Пустеля' },
  { preview: 'images/preview-9.svg', original: 'images/original-9.svg', description: 'Водоспад' },
];

const gallery = document.querySelector('ul.gallery');

// Розмітка формується в JS одним рядком і додається в DOM за одну операцію
const markup = images
  .map(
    ({ preview, original, description }) => `
    <li class="gallery-item">
      <a class="gallery-link" href="${original}">
        <img class="gallery-image" src="${preview}" data-source="${original}" alt="${description}">
      </a>
    </li>`,
  )
  .join('');
gallery.insertAdjacentHTML('beforeend', markup);

// Делегування: один слухач на ul.gallery
gallery.addEventListener('click', (event) => {
  event.preventDefault(); // забороняємо перехід за посиланням (завантаження файлу)

  if (event.target.nodeName !== 'IMG') return; // клік поза зображенням ігноруємо

  const url = event.target.dataset.source;
  console.log(url);

  const instance = basicLightbox.create(`<img src="${url}" alt="${event.target.alt}" width="1280" height="854">`);
  instance.show();
});
