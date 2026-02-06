import express, { Request, Response } from "express";
import cors from "cors";
import config from "./config";
import v1 from "./api/v1";
import errorHandler from "./middleware/error-handler";
import morganMiddleware from "./middleware/morgan-middleware";

export const createServer = () => {
  const app = express();

  app
    .disable("x-powered-by")
    .use(morganMiddleware)
    .use(express.urlencoded({ extended: true }))
    .use(express.json())
    .use(cors());

  // Health check
  app.get("/health", (req: Request, res: Response) => {
    res.json({ ok: true, environment: config.env });
  });

  // API v1 routes
  app.use("/v1", v1);

  // Global error handler
  app.use(errorHandler);

  return app;
};
