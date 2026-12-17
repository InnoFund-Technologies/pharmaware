import {Application, Router} from "express";
import {userRoutes} from "@features/users/routes";
import {authRoutes} from "@features/auth/routes";
import {drugRoutes} from "@features/drugs/routes";
import {patientRoutes} from "@features/patients/routes";
import {passwordResetPage} from "@features/auth/passwordResetPage";
import {authMiddleware} from "@server/middleware/auth";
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

   // Signing in has to work without a token, so these routes guard themselves
   apiRouter.use("/auth", authRoutes);

   // Everything below needs a token. Each router adds the roles its writes need.
   apiRouter.use(authMiddleware);
   apiRouter.use("/users", userRoutes);
   apiRouter.use("/patients", patientRoutes);
   apiRouter.use("/drugs", drugRoutes);
   apiRouter.use("/world-cities", worldCitiesRoutes);

   // Mount all routes under /api
   app.use("/api", apiRouter);

   app.use("/reset-password", passwordResetPage);

   app.use("/docs", docsRoutes)
}
