const logger = require("../../config/logger");
const {
  STATUS,
  ERROR_MESSAGES,
  USER_STATUS,
} = require("../constants/constants");
const userService = require("../services/user.service");

class AdminController {
  async approveUser(req, res) {
    try {
      const { userId } = req.params;

      await userService.updateUserStatus(userId, USER_STATUS.APPROVED);

      return res.status(200).json({
        status: STATUS.SUCCESS,
        message: "User approved successfully",
      });
    } catch (error) {
      logger.error(error, {
        controller: "AdminController",
        method: "approveUser",
      });

      return res.status(error.statusCode || 500).json({
        status: STATUS.FAILED,
        message: error.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
      });
    }
  }

  async rejectUser(req, res) {
    try {
      const { userId } = req.params;

      await userService.updateUserStatus(userId, USER_STATUS.REJECTED);

      return res.status(200).json({
        status: STATUS.SUCCESS,
        message: "User rejected successfully",
      });
    } catch (error) {
      logger.error(error, {
        controller: "AdminController",
        method: "rejectUser",
      });

      return res.status(error.statusCode || 500).json({
        status: STATUS.FAILED,
        message: error.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
      });
    }
  }

  async listPendingUsers(req, res) {
    try {
      const directus = require("../../config/directus");

      const response = await directus.items("users").readByQuery({
        filter: { status: { _eq: USER_STATUS.PENDING } },
        fields: [
          "id",
          "first_name",
          "last_name",
          "email",
          "dob",
          "address",
          "date_created",
        ],
      });

      return res.status(200).json({
        status: STATUS.SUCCESS,
        data: response.data || [],
      });
    } catch (error) {
      logger.error(error, {
        controller: "AdminController",
        method: "listPendingUsers",
      });

      return res.status(500).json({
        status: STATUS.FAILED,
        message: ERROR_MESSAGES.INTERNAL_SERVER_ERROR,
      });
    }
  }
}

const adminController = new AdminController();
module.exports = adminController;
