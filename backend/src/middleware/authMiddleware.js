const { verifyToken, unpackToken } = require("../utills/utills.js");
const { AppDataSource } = require("../data-source");
const User = require("../repository/User");

const userRepository = AppDataSource.getRepository(User);

async function authMiddleware(request, response, next) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      const err = new Error("No authorization header");
      err.status = 401;
      throw err;
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      const err = new Error("Not authorized");
      err.status = 401;
      throw err;
    }
    const verifiedToken = verifyToken(token);
    if(!verifiedToken){
      const err = new Error("Not authorized");
      err.status = 401;
      throw err;
    }

    const unpackedToken = unpackToken(token);
    const user = await userRepository.findOneBy({
      email: unpackedToken.email,
    });
    if (!user) {
      const err = new Error("User not found");
      err.status = 404;
      throw err;
    }
    request.user = user;
    next();
  } catch (error) {
    return response.status(error.status || 500).json({
      message: error.message || "Server error",
    });
  }
}

module.exports = authMiddleware;