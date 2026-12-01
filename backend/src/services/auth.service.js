import jwt from "jsonwebtoken";
import Employee from "../models/employee.model.js";
import ApiError from "../utils/ApiError.js";
import { generateAccessToken, generateRefreshToken } from "../utils/token.js";

// creates both tokens and saves the refresh token on the employee
const issueTokens = async (employee) => {
  const accessToken = generateAccessToken(employee._id);
  const refreshToken = generateRefreshToken(employee._id);

  employee.refreshToken = refreshToken;
  await employee.save();

  return { accessToken, refreshToken };
};

export const registerService = async ({ name, email, password }) => {
  const existing = await Employee.findOne({ email });
  if (existing) throw new ApiError(409, "Employee already exists");

  const employee = await Employee.create({ name, email, password });
  const tokens = await issueTokens(employee);

  return { employee, ...tokens };
};

export const loginService = async ({ email, password }) => {
  const employee = await Employee.findOne({ email }).select("+password");

  if (!employee || !(await employee.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (employee.status !== "active") {
    throw new ApiError(403, "Your account is inactive");
  }

  const tokens = await issueTokens(employee);

  return { employee, ...tokens };
};

export const refreshService = async (incomingRefreshToken) => {
  if (!incomingRefreshToken) throw new ApiError(401, "Refresh token missing");

  // throws if invalid/expired -> 401 via the error middleware
  const decoded = jwt.verify(
    incomingRefreshToken,
    process.env.REFRESH_TOKEN_SECRET,
  );

  const employee = await Employee.findById(decoded.id).select("+refreshToken");

  // the token must match the one we stored, and the account must be active
  if (
    !employee ||
    employee.status !== "active" ||
    employee.refreshToken !== incomingRefreshToken
  ) {
    throw new ApiError(401, "Invalid refresh token");
  }

  // rotation: new access AND new refresh token, the old refresh token dies
  const tokens = await issueTokens(employee);

  return { employee, ...tokens };
};

export const logoutService = async (refreshToken) => {
  if (!refreshToken) return;

  await Employee.updateOne({ refreshToken }, { refreshToken: "" });
};