import { toNodeHandler } from "better-auth/node";
import "dotenv/config";
import express, { Response } from "express";
import { auth } from "./libs/auth.js";
import authMiddleware from "./middlewares/auth.middleware.js";
import { UserRequest } from "./types/user.type.js";
import cors from "cors";

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    credentials: true,
  }),
);

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/me", authMiddleware, (req: UserRequest, res: Response) => {
  const user = req.user;
  res.status(200).json({ user });
});

export default app;
