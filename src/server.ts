import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import db from "./config/db";
import { errorHandler } from "./middlewares/handlers/error.middleware";
import router from "./routes/authRouter";
import { PORT } from "./utils/env";
const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/api/v1", router);
app.use(errorHandler);

async function main() {
  try {
    db;

    app.get("/", (req, res) => {
      res.send("status : success");
    });

    app.listen(PORT, () => {
      console.log(`server is run on port http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error(err);
  }
}

main();
