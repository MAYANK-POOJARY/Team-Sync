import config from "../config/config.js";


const isProduction = config.NODE_ENV === "production";

const baseOptions = {
  httpOnly: true, // JavaScript in the browser can't read it
  secure: isProduction, // https only in production
  sameSite: isProduction ? "none" : "lax", // "none" is needed for a frontend on another domain
  path: "/",
};

export const setAuthCookies = (res, { accessToken, refreshToken }) => {
  res.cookie("accessToken", accessToken, {
    ...baseOptions,
    maxAge: config.ACCESS_TOKEN_TTL_MS,
  });
  res.cookie("refreshToken", refreshToken, {
    ...baseOptions,
    maxAge: config.REFRESH_TOKEN_TTL_MS,
  });
};

export const clearAuthCookies = (res) => {
  res.clearCookie("accessToken", baseOptions);
  res.clearCookie("refreshToken", baseOptions);
};