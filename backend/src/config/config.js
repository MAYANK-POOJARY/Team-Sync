import "dotenv/config"

if (!process.env.MONGO_URI) {
  throw new Error("FATAL ERROR: MONGO_URI is not defined in the environment.");
}

const config = {
    PORT : process.env.PORT || 3000,
    MONGO_URI : process.env.MONGO_URI,
    CLIENT_ORIGINS : process.env.CLIENT_ORIGINS || "http://localhost:5173",
    NODE_ENV : process.env.NODE_ENV || "development",
    ACCESS_TOKEN_TTL_MS : 15 * 60 * 1000, // 15 min
    REFRESH_TOKEN_TTL_MS : 7 * 24 * 60 * 60 * 1000 // 7 days
}

export default config