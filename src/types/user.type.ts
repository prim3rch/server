import { Session, User } from "better-auth";
import { Request } from "express";
export interface UserRequest extends Request {
  user?: User;
  session?: Session;
}
