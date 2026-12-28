import express from "express";
import authRoutes from "./src/routes/authRoutes.js";

const app = express();

const port = 8080;

app.use(express.json());
app.use(authRoutes);

app.listen(port, () => {
  console.log(`server started on port http://localhost:${port}`);
});
