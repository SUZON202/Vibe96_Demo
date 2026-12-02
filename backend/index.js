const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();
const { connectDB } = require('./database/db');

const app = express();
const port = Number(process.env.PORT) || 5000;

const allowedOrigins = (
  process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:3000'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      const corsError = new Error('Not allowed by CORS');
      corsError.statusCode = 403;
      return callback(corsError);
    },
    credentials: true,
  })
);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 150,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many requests, please try again later.' },
});

app.use(express.json({ limit: '1mb' }));
app.use('/api', apiLimiter);

// Routes (consistent /api/* paths plus /users compatibility)
const usersRouter = require('./routes/users');
const productsRouter = require('./routes/products');
const ordersRouter = require('./routes/orders');
const settingsRouter = require('./routes/settings');
const paymentsRouter = require('./routes/payments');

app.use('/api/users', usersRouter);
app.use('/users', usersRouter);
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/settings', settingsRouter);
app.use('/api', paymentsRouter); // /api/create-payment-intent

app.get('/api/health', (req, res) => {
  res.status(200).json({ ok: true, message: 'System is fully operational' });
});

app.get('/', (req, res) => {
  res.send('Swad Grill Backend Running');
});

// Handle malformed JSON or CORS errors cleanly
app.use((err, req, res, next) => {
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).send({ message: 'Invalid JSON payload' });
  }
  if (err?.statusCode === 403 || err?.message === 'Not allowed by CORS') {
    return res.status(403).send({ message: 'Origin not allowed by CORS' });
  }
  console.error('Unhandled server error:', err?.message || err);
  return res.status(err?.statusCode || 500).send({
    message: err?.message || 'Internal server error',
  });
});

connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running on port: ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to database:', error.message);
    process.exit(1);
  });