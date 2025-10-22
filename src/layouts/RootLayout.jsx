import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';

export default function RootLayout() {
  return (
    <>
      <header style={{ padding: '1rem', backgroundColor: '#f0f0f0' }}>
        <nav>
          <NavLink to="/" style={({ isActive }) => ({ marginRight: 10, fontWeight: isActive ? 'bold' : 'normal' })}>Главная</NavLink>
          <NavLink to="/about" style={({ isActive }) => ({ marginRight: 10, fontWeight: isActive ? 'bold' : 'normal' })}>О сайте</NavLink>
          <NavLink to="/breeds" style={({ isActive }) => ({ marginRight: 10, fontWeight: isActive ? 'bold' : 'normal' })}>Породы</NavLink>
          <NavLink to="/register" style={({ isActive }) => ({ marginRight: 10, fontWeight: isActive ? 'bold' : 'normal' })}>Регистрация</NavLink>  {/* Добавлено: ссылка на регистрацию */}
        </nav>
      </header>
      <main style={{ padding: '1rem' }}>
        <Outlet />
      </main>
      <footer style={{ padding: '1rem', textAlign: 'center', fontSize: '0.8rem', color: '#666' }}>
        © 2025 Лапки на Прогулке
      </footer>
    </>
  );
}