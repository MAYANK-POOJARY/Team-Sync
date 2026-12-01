import { registerService, loginService, refreshService, logoutService } from "../services/auth.service.js";
import apiResponse from "../utils/apiResponse.js";
import { setAuthCookies, clearAuthCookies } from "../utils/cookies.js";

export const registerController = async (req, res) => {
  const { employee, accessToken, refreshToken } = await registerService(
    req.body,
  );

  setAuthCookies(res, { accessToken, refreshToken });

  res.status(201).json(apiResponse(201, "Employee registered successfully", employee));
};

export const loginController = async (req, res) => {
  const { employee, accessToken, refreshToken } = await loginService(req.body);

  setAuthCookies(res, { accessToken, refreshToken });

  res.status(200).json(apiResponse(200, "Logged in successfully", employee));
};

export const refreshController = async (req, res) => {
  const { employee, accessToken, refreshToken } = await refreshService(
    req.cookies?.refreshToken,
  );

  setAuthCookies(res, { accessToken, refreshToken });

  res.status(200).json(apiResponse(200, "Tokens refreshed", employee));
};

export const logoutController = async (req, res) => {
  await logoutService(req.cookies?.refreshToken);

  clearAuthCookies(res);

  res.status(200).json(apiResponse(200, "Logged out successfully"));
};

// authMiddleware already loaded the employee, so there's nothing for a service to do
export const getMeController = async (req, res) => {
  res.status(200).json(apiResponse(200, "Current employee", req.employee));
};