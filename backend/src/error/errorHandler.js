const dotenv = require('dotenv');
dotenv.config();
const errorHandler = (err, req, res, next) => {
  console.error(err); // логируем всегда

  const statusCode = err.status || err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && {
      stack: err.stack,
    }),
  });
};

module.exports = errorHandler;
