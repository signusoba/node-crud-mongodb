import express from "express";
import bodyParser from "body-parser";
import blogRoutes from "./routes/BlogRoutes.js";

const app = express();

app.use(bodyParser.json());

app.use("/api", blogRoutes);

export default app;