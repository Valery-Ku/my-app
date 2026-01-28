import express, { Request, Response, NextFunction } from 'express';
import sqlite3 from 'sqlite3';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 3001;

interface User {
  id?: number;
  username: string;
  password: string;
  email: string;
  pets: string;
  phone: string;
}

interface UserRequest {
  username: string;
  email: string;
  password: string;
  dogBreeds?: string[];
  customBreed?: string;
  phone: string;
}

const validatePhone = (phone: string): boolean => {
  const cleanedPhone = phone.replace(/[\s\-]/g, '');
  return /^\+7\d{10}$/.test(cleanedPhone);
};

const formatPhone = (phone: string): string => {
  const cleaned = phone.replace(/[^\d]/g, '');
  if (cleaned.length === 11 && cleaned.startsWith('7')) {
    return `+7 ${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7, 9)} ${cleaned.slice(9, 11)}`;
  }
  return phone;
};

const db = new sqlite3.Database('./users.db', (err: Error | null) => {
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
    )`, (err: Error | null) => {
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

app.post('/api/users', (req: Request, res: Response) => {
  const { username, email, password, dogBreeds, customBreed, phone }: UserRequest = req.body;
  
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
  stmt.run(username, password, email, petsStr, formattedPhone, function(this: sqlite3.RunResult, err: Error | null) {
    if (err) {
      console.error('Ошибка вставки:', err.message);
      if ((err as any).code === 'SQLITE_CONSTRAINT') {
        return res.status(400).json({ error: 'Email или телефон уже используется' });
      }
      return res.status(500).json({ error: 'Ошибка базы' });
    }
    res.status(201).json({ message: 'Пользователь добавлен', id: this.lastID });
  });
  stmt.finalize();
});

app.get('/api/users', (req: Request, res: Response) => {
  db.all('SELECT * FROM users', [], (err: Error | null, rows: User[]) => {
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
  db.close((err: Error | null) => {
    if (err) {
      console.error('Ошибка:', err.message);
    }
    process.exit(0);
  });
});