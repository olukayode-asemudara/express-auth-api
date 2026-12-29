import app from "./src/app.js";
import connectDB from "./src/config/database.js";

const port = 8080;

const startServer = async () => {
  await connectDB();

  app.listen(port, () => {
    console.log(`server started on port http://localhost:${port}`);
  });
};

startServer();
