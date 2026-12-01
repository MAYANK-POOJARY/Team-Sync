import jwt from "jsonwebtoken";
import config from "../config/config.js";


export const generateAccessToken = (employeeId) =>
  jwt.sign({ id: employeeId }, process.env.ACCESS_TOKEN_SECRET, {
    expiresIn: config.ACCESS_TOKEN_TTL_MS / 1000, // jwt wants seconds
  });

export const generateRefreshToken = (employeeId) =>
  jwt.sign({ id: employeeId }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: config.REFRESH_TOKEN_TTL_MS / 1000,
  });