import { Request, Response, NextFunction } from "express";
import { AppError } from "../errors";

export function error_handler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  void _next;

  if (err instanceof AppError) {
    res.status(err.status_code).json({ error: err.message });
    return;
  }

  res.status(500).json({ error: "Internal server error" });
}
