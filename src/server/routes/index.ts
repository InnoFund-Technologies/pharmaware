import {Application, Router} from "express";
import {userRoutes} from "@server/features/users/routes";
import {authRoutes} from "@server/features/auth/routes";
import {drugRoutes} from "@server/features/drugs/routes";
import {patientRoutes} from "@server/features/patients/routes";
import {docsRoutes} from "@server/features/docs/routes";

export function registerRoutes(app: Application): void {
  const apiRouter = Router();

  // Health check route
  apiRouter.get("/health", (_, res) => {
    res.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      version: process.env.package_version,
    });
  });

  apiRouter.use("/users", userRoutes);
  apiRouter.use("/patients", patientRoutes);
  apiRouter.use("/drugs", drugRoutes);
  apiRouter.use("/auth", authRoutes);

  // Mount all routes under /api
  app.use("/api", apiRouter);

  app.use("/docs", docsRoutes)
}
