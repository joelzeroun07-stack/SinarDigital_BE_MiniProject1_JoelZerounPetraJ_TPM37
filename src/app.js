import express from "express";
import indexRouter from "./routes/index.js";
import apiRouter from "./routes/apiRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
app.use("/api", apiRouter);

app.use(errorHandler);

export default app;
