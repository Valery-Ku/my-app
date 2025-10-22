const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 3001;

const validatePhone = (phone) => {
  const cleanedPhone = phone.replace(/[\s\-]/g, '');
  return /^\+7\d{10}$/.test(cleanedPhone);
};

const formatPhone = (phone) => {
  const cleaned = phone.replace(/[^\d]/g, '');
  if (cleaned.length === 11 && cleaned.startsWith('7')) {
    return `+7 ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7, 9)} ${cleaned.slice(9, 11)}`;
  }
  return phone;
};

const db = new sqlite3.Database('./users.db', (err) => {
  if (err) {
    console.error('Ошибка:', err.message);
  } else {
    console.log('База подключена.');
    db.run(`CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      password TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      pets TEXT,
      phone TEXT NOT NULL UNIQUE
    )`, (err) => {
      if (err) {
        console.error('Ошибка создания таблицы:', err.message);
      } else {
        console.log('Таблица Users создана (поля: id, username, password, email, pets, phone).');
      }
    });
  }
});

app.use(cors());
app.use(bodyParser.json());

app.post('/api/users', (req, res) => {
  const { username, email, password, dogBreeds, customBreed, phone } = req.body;

  if (!username || !email || !password || !phone) {
    return res.status(400).json({ error: 'Обязательные поля отсутствуют' });
  }

  if (!validatePhone(phone)) {
    return res.status(400).json({ error: 'Неверный формат телефона (+7 + 10 цифр)' });
  }

  let petsArray = dogBreeds || [];
  if (customBreed && customBreed.trim()) {
    petsArray = [...petsArray, customBreed.trim()];
  }
  const petsStr = JSON.stringify(petsArray);

  const formattedPhone = formatPhone(phone);

  const stmt = db.prepare('INSERT INTO users (username, password, email, pets, phone) VALUES (?, ?, ?, ?, ?)');
  stmt.run(username, password, email, petsStr, formattedPhone, function(err) {
    if (err) {
      console.error('Ошибка вставки:', err.message);
      if (err.code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({ error: 'Email или телефон уже используется' });
      }
      return res.status(500).json({ error: 'Ошибка базы' });
    }
    res.status(201).json({ message: 'Пользователь добавлен', id: this.lastID });
  });
  stmt.finalize();
});

app.get('/api/users', (req, res) => {
  db.all('SELECT * FROM users', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: 'Ошибка' });
    } else {
      const usersWithParsedPets = rows.map(user => ({
        ...user,
        pets: JSON.parse(user.pets || '[]')
      }));
      res.json({ users: usersWithParsedPets });
    }
  });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
  console.log('Эндпоинт POST /api/users готов для вставки всех данных формы.');
});

process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Ошибка:', err.message);
    }
    process.exit(0);
  });
});