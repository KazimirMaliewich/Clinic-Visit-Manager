const { AppDataSource } = require("../data-source");
const User = require("../repository/User");
const {
  hashPassword,
  comparePassword,
  generateToken,
} = require("../utills/utills");

const userRepository = AppDataSource.getRepository(User);

async function signUp(req, res, next) {
  try {
    const { email, phoneNumber, fullName, password } = req.body;

    // ✅ ПРАВИЛЬНЫЙ findOneBy
    const user = await userRepository.findOneBy({ email });

    if (user) {
      const err = new Error("User already exists");
      err.status = 409;
      throw err;
    }

    const hashedPassword = await hashPassword(password);

    const createdUser = userRepository.create({
      email,
      fullName,
      phoneNumber,
      password: hashedPassword,
    });

    await userRepository.save(createdUser);

    delete createdUser.password;

    const token = generateToken(createdUser);

    res.status(201).json({ token });
  } catch (err) {
    next(err);
  }
}

async function signIn(req, res, next) {
  try {
    const { email, password } = req.body;

    const user = await userRepository
      .createQueryBuilder("user")
      .addSelect("user.password")
      .where("user.email = :email", { email })
      .getOne();
    if (!user) {
      const err = new Error("Invalid credentials");
      err.status = 401;
      throw err;
    }
    const isMatch = await comparePassword(password, user.password);
    if (!isMatch) {
      const err = new Error("Invalid credentials");
      err.status = 401;
      throw err;
    }

    delete user.password;
    const token = generateToken(user);

    res.json({ token });
  } catch (err) {
    next(err);
  }
}

async function getProfile(req, res) {
  res.json(req.user);
}

module.exports = {
  signUp,
  signIn,
  getProfile,
};
