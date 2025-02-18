import express from "express";

export const validateDrug = async (
  _req: express.Request,
  _res: express.Response,
  next: express.NextFunction
) => {
  return next();
};
