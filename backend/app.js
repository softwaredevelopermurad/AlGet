// Fayl: backend/app.js
// Layihənin giriş nöqtəsi
const path = require('path');
// .env config qovluğundadır, ona görə yolu göstəririk
require('dotenv').config({ path: path.join(__dirname, 'config', '.env') });

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } })); // təhlükəsizlik başlıqları
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true })); // frontend-ə icazə
app.use(morgan('dev'));       // sorğuları konsola yazır
app.use(express.json());      // JSON body-ni oxuyur
app.use(cookieParser());      // cookie-ni oxuyur
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // şəkillər

app.use('/api/auth', require('./routers/authRouter'));
app.use('/api/products', require('./routers/productRouter'));
app.use('/api/categories', require('./routers/categoryRouter'));
app.use('/api/cart', require('./routers/cartRouter'));
app.use('/api/orders', require('./routers/orderRouter'));

app.use(errorHandler); // həmişə ən sonda olmalıdır

// Əvvəl baza, sonra server
connectDB()
  .then(() => app.listen(process.env.PORT, () => console.log(`Server: ${process.env.PORT}`)))
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });