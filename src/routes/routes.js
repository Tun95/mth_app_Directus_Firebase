const constants = require("../constants/constants");
const userController = require("../controllers/user.controller");
const { signupValidation, signinValidation } = require("../util/validators");
const {
  authenticate,
  checkApproved,
  checkAdmin,
} = require("../middlewares/auth.middleware");
const adminController = require("../controllers/admin.controller");

setupRoutes = (server) => {
  //USER
  server
    .route("/api/users/signup")
    .post(signupValidation, userController.signup);
  server.route("/api/users/login").post(signinValidation, userController.login);

  server
    .route("/api/admin/users/pending")
    .get(authenticate, checkAdmin, adminController.listPendingUsers);

  server
    .route("/api/admin/users/:userId/approve")
    .patch(authenticate, checkAdmin, adminController.approveUser);

  server
    .route("/api/admin/users/:userId/reject")
    .patch(authenticate, checkAdmin, adminController.rejectUser);

  server.get("/health", async (req, res) => {
    res.status(200).json({
      status: constants.HEALTH_STATUS.UP,
      message: "Auth service is healthy",
    });
  });

  server.get("/", async (req, res) => {
    res.status(200).json({
      status: constants.HEALTH_STATUS.UP,
      message: "Auth service is running",
    });
  });
};

module.exports = setupRoutes;
