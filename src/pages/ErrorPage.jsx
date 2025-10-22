import React from 'react';
import { useRouteError } from 'react-router-dom';

export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Ошибка</h1>
      <p>{error.statusText || error.message || 'Что-то пошло не так.'}</p>
    </div>
  );
}