import ApiError from "../utils/ApiError.js";

// usage: roleMiddleware("admin")  or  roleMiddleware("admin", "manager")
const roleMiddleware =
  (...allowedRoles) =>
  (req, res, next) => {
    if (!req.employee) throw new ApiError(401, "Please log in to continue");

    if (!allowedRoles.includes(req.employee.role)) {
      throw new ApiError(403, "You do not have permission to do this");
    }

    next();
  };

export default roleMiddleware;