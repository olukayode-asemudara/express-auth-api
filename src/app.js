import express from "express";
import authRoutes from "./routes/authRoutes.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";

const app = express();

app.use(express.json());
app.use(authRoutes);
app.use(errorMiddleware);

export default app;
