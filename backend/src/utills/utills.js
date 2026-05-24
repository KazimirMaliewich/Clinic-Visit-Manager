const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
dotenv.config();
const saltRounds = 10;
const hashPassword = async (password) => {
  return bcrypt.hash(password, saltRounds);
};

const comparePassword = async (password, hashedPassword) => {
  return bcrypt.compare(password, hashedPassword);
};

const generateToken = (payload) => {
  return jwt.sign(
    payload,
    process.env.SECRET_KEY,
    { expiresIn: '30d' }
  );
};

const verifyToken = (token) => {
  return jwt.verify(token, process.env.SECRET_KEY);
};

const unpackToken = (token) => {
  return jwt.decode(token, process.env.SECRET_KEY)
}

module.exports = {
  hashPassword,
  comparePassword,
  generateToken,
  verifyToken,
  unpackToken
};
