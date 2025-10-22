import React, { useState } from "react";
import breedsData from "../data/breedsData";
import Loader from '../components/Loader';

export default function Register() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "", 
    password: "",
    confirmPassword: "",
    dogBreeds: [],
    customBreed: "",
      });

  const [errors, setErrors] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBreedChange = (e) => {
    const options = e.target.options;
    const selected = [];
    for (let i = 0; i < options.length; i++) {
      if (options[i].selected) {
        selected.push(options[i].value); // value — это name породы
      }
    }
    if (selected.length > 3) {
      alert("Вы можете выбрать не более 3-х пород собак.");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      dogBreeds: selected,
    }));
  };

  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChars;
  };

const validatePhone = (phone) => {
  const cleanedPhone = phone.replace(/[\s\-]/g, '');
  return /^\+7\d{10}$/.test(cleanedPhone);
};

  const handleSubmit = async (e) => {
    e.preventDefault();
    let errorMessage = "";

    if (formData.username.length < 3 || formData.username.length > 15) {
      errorMessage += "Логин должен быть от 3 до 15 символов.\n";
    }

    if (!validatePassword(formData.password)) {
      errorMessage +=
        "Пароль должен содержать заглавные буквы, строчные буквы, цифры и специальные символы.\n";
    }

    if (formData.password !== formData.confirmPassword) {
      errorMessage += "Пароли не совпадают! Пожалуйста, повторите ввод.\n";
    }

    if (formData.dogBreeds.length > 3) {
      errorMessage += "Вы можете выбрать не более 3-х пород собак.\n";
    }

    if (!validatePhone(formData.phone)) {
      errorMessage += "Номер телефона должен быть в формате +7 xxx xxx xx xx.\n";
    }

    if (errorMessage) {
      setErrors(errorMessage);
      return;
    }

    setErrors("");
    setLoading(true);

    try {
      const response = await fetch('http://localhost:3001/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Ошибка при сохранении данных');
      }

      await new Promise((res) => setTimeout(res, 2000));

      alert("Регистрация прошла успешно!");

      setFormData({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        dogBreeds: [],
        customBreed: "",
        phone: "",
      });
    } catch (error) {
      alert("Ошибка при регистрации. Попробуйте позже.");
      console.error('Ошибка:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registration" style={{ color: "white" }}>
      <h2>Регистрация</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Введите логин"
          minLength={3}
          maxLength={15}
          required
          value={formData.username}
          onChange={handleChange}
          disabled={loading}
        />
        <input
          type="email"
          name="email"
          placeholder="Введите электронную почту"
          required
          value={formData.email}
          onChange={handleChange}
          disabled={loading}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Введите номер телефона (+7 xxx xxx xx xx)"
          required
          value={formData.phone}
          onChange={handleChange}
          disabled={loading}
        />
        <input
          type="password"
          name="password"
          placeholder="Введите пароль"
          minLength={6}
          maxLength={15}
          required
          value={formData.password}
          onChange={handleChange}
          disabled={loading}
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Повторите пароль"
          minLength={6}
          maxLength={15}
          required
          value={formData.confirmPassword}
          onChange={handleChange}
          disabled={loading}
        />
        <p>Выберите породу собаки (можно выбрать до 3-х):</p>
        <select
          name="dogBreeds"
          multiple
          size={10}
          value={formData.dogBreeds}
          onChange={handleBreedChange}
          disabled={loading}
        >
          {breedsData.map(({ name }) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <br />
        <label>
          Или введите свою породу:
          <input
            type="text"
            name="customBreed"
            placeholder="Введите породу"
            value={formData.customBreed}
            onChange={handleChange}
            disabled={loading}
          />
        </label>
        {errors && (
          <div
            style={{
              whiteSpace: "pre-wrap",
              color: "red",
              marginBottom: "10px",
            }}
          >
            {errors}
          </div>
        )}
        <button type="submit" disabled={loading}>
          {loading ? "Загрузка..." : "Зарегистрироваться"}
        </button>
      </form>
      {loading && <Loader />}
      <div>
        <a href="/login.html" style={{ color: "lightblue" }}>
          Уже зарегистрированы? Войти
        </a>
      </div>
    </div>
  );
}