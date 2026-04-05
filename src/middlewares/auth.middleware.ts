import { NextFunction, Response } from "express";
import { auth } from "../libs/auth.js";
import { fromNodeHeaders } from "better-auth/node";
import { UserRequest } from "../types/user.type.js";

const authMiddleware = async (
  req: UserRequest,
  res: Response,
  next: NextFunction,
) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  req.user = session.user;
  req.session = session.session;
  next();
};

export default authMiddleware;
