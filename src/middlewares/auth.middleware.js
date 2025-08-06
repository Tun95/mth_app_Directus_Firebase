const { auth } = require("../../config/firebase");
const { getAuth } = require("firebase/auth");
const logger = require("../../config/logger");
const { STATUS } = require("../constants/constants");

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        status: STATUS.FAILED,
        message: "Authentication token required",
      });
    }

    const token = authHeader.split(" ")[1];
    const decodedToken = await getAuth().verifyIdToken(token);

    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
      email_verified: decodedToken.email_verified,
    };

    next();
  } catch (error) {
    logger.error(error, { middleware: "auth", method: "authenticate" });

    return res.status(401).json({
      status: STATUS.FAILED,
      message: "Invalid or expired token",
    });
  }
};

const checkApproved = async (req, res, next) => {
  try {
    const userService = require("../services/user.service");
    const user = await userService.getUserByEmail(req.user.email);

    if (!user || user.status !== "approved") {
      return res.status(403).json({
        status: STATUS.FAILED,
        message: "Account not approved",
      });
    }

    next();
  } catch (error) {
    logger.error(error, { middleware: "auth", method: "checkApproved" });
    next(error);
  }
};

const checkAdmin = async (req, res, next) => {
  try {
    const directus = require("../../config/directus");

    // Get user role from Directus
    const response = await directus.items("directus_users").readByQuery({
      filter: { email: { _eq: req.user.email } },
      fields: ["role.name"],
    });

    const user = response.data?.[0];

    if (!user || user.role?.name !== "Admin") {
      return res.status(403).json({
        status: STATUS.FAILED,
        message: "Admin access required",
      });
    }

    next();
  } catch (error) {
    logger.error(error, { middleware: "auth", method: "checkAdmin" });
    next(error);
  }
};

module.exports = {
  authenticate,
  checkApproved,
  checkAdmin,
};
