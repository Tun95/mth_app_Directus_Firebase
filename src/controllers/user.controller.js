const logger = require("../../config/logger");
const {
  STATUS,
  ERROR_MESSAGES,
  USER_STATUS,
} = require("../constants/constants");
const userService = require("../services/user.service");

class UserController {
  // User signup
  async signup(req, res) {
    try {
      const {
        first_name,
        last_name,
        middle_name,
        email,
        password,
        dob,
        address,
      } = req.body;

      const user = await userService.createUser({
        first_name,
        last_name,
        middle_name,
        email,
        password,
        dob,
        address,
      });

      return res.status(201).json({
        status: STATUS.SUCCESS,
        data: {
          id: user.id,
          email: user.email,
          status: user.status,
          message: "Verification email sent. Please check your inbox.",
        },
      });
    } catch (error) {
      logger.error(error, { controller: "UserController", method: "signup" });

      const statusCode = error.statusCode || 500;
      const message = error.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR;

      return res.status(statusCode).json({
        status: STATUS.FAILED,
        message,
      });
    }
  }

  // User login
  async login(req, res) {
    try {
      const { email, password } = req.body;

      //Check if user exists in our DB and is approved
      const user = await userService.getUserByEmail(email);
      if (!user || user.status !== USER_STATUS.APPROVED) {
        return res.status(401).json({
          status: STATUS.FAILED,
          message: "Account not found or not approved",
        });
      }

      //Authenticate with Firebase
      const { signInWithEmailAndPassword } = require("../../config/firebase");
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      const firebaseUser = userCredential.user;

      //Check if email is verified
      if (!firebaseUser.emailVerified) {
        return res.status(403).json({
          status: STATUS.FAILED,
          message: "Email not verified. Please check your inbox.",
        });
      }

      //Generate JWT or session token
      return res.status(200).json({
        status: STATUS.SUCCESS,
        data: {
          id: user.id,
          email: user.email,
          name: `${user.first_name} ${user.last_name}`,
          token: generatedToken,
        },
      });
    } catch (error) {
      logger.error(error, { controller: "UserController", method: "login" });

      let message = ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
      if (error.code === "auth/wrong-password") {
        message = "Invalid credentials";
      } else if (error.code === "auth/user-not-found") {
        message = "User not found";
      }

      return res.status(401).json({
        status: STATUS.FAILED,
        message,
      });
    }
  }
}

const userController = new UserController();
module.exports = userController;
