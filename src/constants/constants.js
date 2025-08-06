const STATUS = {
  ACTIVE: "active",
  INACTIVE: "inactive",
  PENDING: "pending",
  FAILED: "failed",
  SUCCESS: "success",
  ERROR: "error",
  COMPLETED: "completed",
  PROCESSING: "processing",
  CANCELLED: "cancelled",
  REJECTED: "rejected",
  PENDING_APPROVAL: "pending_approval",
};

const ROLES = {
  ADMIN: "admin",
  USER: "user",
};

const HEALTH_STATUS = {
  UP: "up",
  DOWN: "down",
  DEGRADED: "degraded",
};

const ERROR_MESSAGES = {
  BAD_REQUEST: "Bad Request",
  INVALID_API_KEY: "Invalid Api Key",
  VALIDATION_ERROR: "Validation Error",
  FORBIDDEN: "Forbidden access",
  UNAUTHORIZED: "Unauthorized",
  NOT_FOUND: "Not Found",
  INTERNAL_SERVER_ERROR: "Internal Server Error",
  SERVICE_UNAVAILABLE: "Service Unavailable",
  INVALID_CREDENTIAL: "Invalid credential",
};

const USER_STATUS = {
  PENDING: "pending",
  APPROVED: "approved",
  REJECTED: "rejected",
};

const FIREBASE_ERRORS = {
  EMAIL_EXISTS: "auth/email-already-in-use",
  INVALID_EMAIL: "auth/invalid-email",
  WEAK_PASSWORD: "auth/weak-password",
};

module.exports = {
  STATUS,
  HEALTH_STATUS,
  ROLES,
  ERROR_MESSAGES,
  USER_STATUS,
  FIREBASE_ERRORS,
};
