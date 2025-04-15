import {Application, Router} from "express";
import {userRoutes} from "@features/users/routes";
import {authRoutes} from "@features/auth/routes";
import {drugRoutes} from "@features/drugs/routes";
import {patientRoutes} from "@features/patients/routes";
import {docsRoutes} from "@features/docs/routes";
import {worldCitiesRoutes} from "@features/worldcities/routes";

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
   apiRouter.use("/world-cities", worldCitiesRoutes);
   apiRouter.use("/auth", authRoutes);

   // Mount all routes under /api
   app.use("/api", apiRouter);

   app.use("/docs", docsRoutes)
}
