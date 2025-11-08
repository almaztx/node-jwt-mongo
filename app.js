require('dotenv').config();
const express = require('express');
const cors  = require('cors');
const connectDB = require('./config/db');

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

// публичные роуты
app.get('/', (_, res) => res.json({ msg: 'JWT-Mongo demo alive' }));

// авторизация
app.use('/api/auth', require('./routes/auth'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}/`));