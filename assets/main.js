/* аккордеон */
document.querySelectorAll('.accordion_header').forEach(header => {
    header.addEventListener('click', () => {
        const submenu = header.nextElementSibling;
        submenu.classList.toggle('active');
        header.classList.toggle('active');
    });
});


/* ------------- */


/* модалка */
const modal = document.getElementById('modal');
const openButtons = document.querySelectorAll('.open-modal'); // выбираем все кнопки
const close = document.querySelector('.close-modal');


openButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault(); // чтобы ссылка # не прыгала вверх
        modal.classList.add('active');
    });
});

close.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});


/* ------------- */


// Эффект движения элементов при наведении курсора в баннере
const banner = document.querySelector('.banner');
const stars = document.querySelectorAll('.star');
const bannerImg = document.querySelector('.banner img[alt="banner"]');
const textBlock = document.querySelector('.banner_txt');

banner.addEventListener('mousemove', (e) => {
    const { width, height } = banner.getBoundingClientRect();
    const offsetX = (e.clientX / width - 0.5) * 2; // от -1 до 1
    const offsetY = (e.clientY / height - 0.5) * 2;

    // Двигаем звёзды — разные скорости для глубины
    stars.forEach((star, i) => {
        const speed = (i + 1) * 10; // 10, 20, 30 — разная скорость
        star.style.transform = `translate(${offsetX * speed}px, ${offsetY * speed}px)`;
    });

    // Двигаем картинку баннера чуть слабее
    bannerImg.style.transform = `translate(${offsetX * 20}px, ${offsetY * 20}px)`;

    // Немного двигаем текст в обратную сторону для эффекта глубины
    textBlock.style.transform = `translate(${-offsetX * 10}px, ${-offsetY * 10}px)`;
});

banner.addEventListener('mouseleave', () => {
    // Возврат в исходное положение
    stars.forEach(star => (star.style.transform = 'translate(0,0)'));
    bannerImg.style.transform = 'translate(0,0)';
    textBlock.style.transform = 'translate(0,0)';
});


/* ----------- */


//движение карточек галереи при скролле
const galleryItems = document.querySelectorAll('.gallery-item');
const gallery = document.querySelector('.gallery');

window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;

    if (!gallery) return;

    const galleryTop = gallery.offsetTop;
    const galleryHeight = gallery.offsetHeight;
    
    // Проверяем, находится ли галерея в зоне видимости
    if (scrollTop + windowHeight > galleryTop && scrollTop < galleryTop + galleryHeight) {
        const relativeScroll = scrollTop + windowHeight - galleryTop;

        galleryItems.forEach((item, idx) => {
            // Чередуем направление для столбцов: 1 и 3 вверх, 2 и 4 вниз
            const direction = idx % 4 === 0 || idx % 4 === 2 ? -1 : 1;
            const translateY = Math.min(30, relativeScroll * 0.03) * direction; // максимум 30px
            item.style.transform = `translateY(${translateY}px)`;
        });
    } else {
        // Возврат в исходное положение
        galleryItems.forEach(item => item.style.transform = 'translateY(0)');
    }
});

/* ----------- */

/* звук */
document.querySelectorAll('button, a, .btn_catalog, .accordion_header,  .close, .modal_img').forEach(el => {
  el.addEventListener('click', () => {
    const sound = document.getElementById('clickSound');
    if (sound) {
      sound.currentTime = 0; // перезапуск звука при каждом клике
      sound.play();
    }
  });
});

/* ----------- */

/* consult */
document.addEventListener("DOMContentLoaded", () => {
  const consult = document.querySelector(".consult");

  if (consult) {
    // Прячем изначально
    gsap.set(consult, {
      opacity: 0,
      xPercent: -100,
      scale: 0.8,
      transformOrigin: "center center"
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Анимация появления
          gsap.to(consult, {
            opacity: 1,
            xPercent: -50, // ← чтобы остался по центру
            scale: 1.1,
            duration: 0.1,
       ease: "back.out(6)",
            onComplete: () => {
              gsap.to(consult, {
                scale: 1,
              });
            }
          });
          observer.unobserve(consult);
        }
      });
    }, { threshold: 0.1 });
    observer.observe(consult);
  }
});

/* ----------- */

 //перемещение карточек галереи
  document.addEventListener('DOMContentLoaded', () => {
    const gallery = document.querySelector('.gallery');
    const items = document.querySelectorAll('.gallery-item');

    if (!gallery || items.length === 0) return;

    // Максимальное смещение в пикселях
    const maxShift = 12;

    gallery.addEventListener('mousemove', (e) => {
      const galleryRect = gallery.getBoundingClientRect();
      const centerX = galleryRect.left + galleryRect.width / 2;
      const centerY = galleryRect.top + galleryRect.height / 2;

      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;

      // Нормализуем: -1 ... 1
      const xPercent = mouseX / (galleryRect.width / 2);
      const yPercent = mouseY / (galleryRect.height / 2);

      items.forEach((item, index) => {
        // Уникальное направление и сила смещения для каждой карточки
        const signX = (index % 2 === 0) ? 1 : -1;
        const signY = (Math.floor(index / 2) % 2 === 0) ? 1 : -1;

        const shiftX = xPercent * maxShift * signX;
        const shiftY = yPercent * maxShift * signY;

        item.style.transform = `translate(${shiftX}px, ${shiftY}px)`;
      });
    });

    // Сброс при выходе курсора
    gallery.addEventListener('mouseleave', () => {
     items.forEach((item, index) => {
  const signX = (index % 2 === 0) ? 1 : -1;
  const signY = (Math.floor(index / 2) % 2 === 0) ? 1 : -1;
  const shiftX = xPercent * maxShift * signX;
  const shiftY = yPercent * maxShift * signY;
  item.style.setProperty('--shift-x', `${shiftX}px`);
  item.style.setProperty('--shift-y', `${shiftY}px`);
});
    });
  });
