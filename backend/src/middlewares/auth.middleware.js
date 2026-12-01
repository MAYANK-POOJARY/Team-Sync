import jwt from "jsonwebtoken";
import Employee from "../models/employee.model.js";
import ApiError from "../utils/ApiError.js";

const authMiddleware = async (req, res, next) => {
  const accessToken = req.cookies?.accessToken;
  if (!accessToken) throw new ApiError(401, "Please log in to continue");

  // throws if the token is fake or expired, and the error middleware turns that into a 401
  const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);

  const employee = await Employee.findById(decoded.id);
  if (!employee || employee.status !== "active") {
    throw new ApiError(401, "Employee not found or inactive");
  }

  req.employee = employee;
  next();
};

export default authMiddleware;