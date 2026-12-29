import app from "./src/app.js";

const port = 8080;

app.listen(port, () => {
  console.log(`server started on port http://localhost:${port}`);
});
