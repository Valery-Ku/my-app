import React from 'react';
import { useNavigate } from 'react-router-dom';
import CurrentTime from '../components/CurrentTime';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Лапки на Прогулке</h1>
      <CurrentTime />
      <p>
        “Лапки на Прогулке” сделает выгул ваших пушистых друзей более удобным и увлекательным.
      </p>
      <button onClick={() => navigate('/about')}>
        Что мы предлагаем?
      </button>
    </div>
  );
}