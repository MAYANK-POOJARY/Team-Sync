import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import corsOptions from "./config/cors.js";
import apiResponse from "./utils/apiResponse.js";
import notFound from "./middlewares/notFound.middleware.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.get("/api/health", (req, res) => {
  res.status(200).json(apiResponse(200, "Server is running"));
});


app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorMiddleware);

export default app;