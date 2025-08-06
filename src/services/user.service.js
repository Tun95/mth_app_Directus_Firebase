const logger = require("../../config/logger");
const directus = require("../../config/directus");
const {
  auth,
  createUserWithEmailAndPassword,
  sendEmailVerification,
} = require("../../config/firebase");
const { USER_STATUS } = require("../constants/constants");

class UserService {

  // Create a new user
  async createUser({
    first_name,
    last_name,
    middle_name,
    email,
    password,
    dob,
    address,
  }) {
    try {
      // Create user in Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const firebaseUser = userCredential.user;

      // Send verification email
      await sendEmailVerification(firebaseUser);

      // Create user in Directus
      const user = await directus.items("users").createOne({
        first_name,
        last_name,
        middle_name,
        email,
        password: "firebase_protected", // Placeholder since auth is handled by Firebase
        dob,
        address,
        status: USER_STATUS.PENDING,
        firebase_uid: firebaseUser.uid,
      });

      return user;
    } catch (error) {
      logger.error(error, { service: "UserService", method: "createUser" });

      // Handle Firebase specific errors
      if (error.code === "auth/email-already-in-use") {
        error.statusCode = 409;
        error.message = "Email already in use";
      }

      throw error;
    }
  }

  // Get user by email
  async getUserByEmail(email) {
    try {
      const response = await directus.items("users").readByQuery({
        filter: { email: { _eq: email } },
        limit: 1,
      });

      return response.data?.[0] || null;
    } catch (error) {
      logger.error(error, { service: "UserService", method: "getUserByEmail" });
      throw error;
    }
  }

  // Update user status
  async updateUserStatus(userId, status) {
    try {
      await directus.items("users").updateOne(userId, { status });
      return true;
    } catch (error) {
      logger.error(error, {
        service: "UserService",
        method: "updateUserStatus",
      });
      throw error;
    }
  }
}

const userService = new UserService();
module.exports = userService;
