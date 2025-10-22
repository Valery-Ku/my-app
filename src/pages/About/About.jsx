import React from 'react';
import './About.css';

const paragraphs = [
  {
    title: 'Отслеживание прогулок',
    text: `С помощью нашего приложения вы можете легко отслеживать, сколько времени вы проводите на свежем воздухе с вашим питомцем. Это поможет планировать оптимальные прогулки и следить за физической активностью вашей собаки.`,
    imgSrc: '/images/about1.jpg',
    alt: 'Прогулка с собакой',
    icon: { src: '/icons/walking.png', alt: 'Иконка прогулки' },
  },
  {
    title: 'Маршруты и локации',
    text: `Мы предоставляем возможность фиксировать место прогулки и сохранять маршруты. Вы сможете видеть, где вы гуляли, и находить новые интересные места для прогулок.`,
    imgSrc: '/images/about2.jpg',
    alt: 'Карта маршрута',
    icon: { src: '/icons/map.png', alt: 'Иконка карты' },
  },
  {
    title: 'Личный кабинет',
    text: `В вашем личном кабинете вы сможете управлять информацией о вашем питомце и отслеживать историю прогулок.`,
    imgSrc: '/images/about3.jpg',
    alt: 'Личный кабинет',
    icon: { src: '/icons/user.png', alt: 'Иконка пользователя' },
  },
  {
    title: 'Присоединяйтесь к нам',
    text: `Присоединяйтесь к “Лапки на Прогулке” и сделайте каждую прогулку с вашим питомцем незабываемой! Мы уверены, что Вы и ваша собака будете наслаждаться каждым моментом на свежем воздухе.`,
    imgSrc: '/images/about4.jpg',
    alt: 'Счастливая собака',
    icon: { src: '/icons/heart.png', alt: 'Иконка сердца' },
  },
];

export default function About() {
  return (
    <div className="about-container">
      <h1>О сайте</h1>
      {paragraphs.map(({ title, text, imgSrc, alt, icon }, index) => {
        const isEven = index % 2 === 0;
        return (
          <div key={index} className={`about-paragraph ${isEven ? 'even' : 'odd'}`}>
            <img src={imgSrc} alt={alt} className="about-image" />
            <div className="about-text-wrapper">
              <h2 className="about-title">{title}</h2>
              <p className="about-text">{text}</p>
              <div className="about-icon-wrapper">
                <img src={icon.src} alt={icon.alt} className="about-icon" />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
