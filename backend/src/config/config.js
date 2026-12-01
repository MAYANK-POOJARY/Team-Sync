import "dotenv/config"

if (!process.env.MONGO_URI) {
  throw new Error("FATAL ERROR: MONGO_URI is not defined in the environment.");
}

const config = {
    PORT : process.env.PORT || 3000,
    MONGO_URI : process.env.MONGO_URI,
    CLIENT_ORIGINS : process.env.CLIENT_ORIGINS || "http://localhost:5173"
}

export default config