import { Router } from "express"; 
import {
  validateLoginInput,
  validateRegisterInput,
} from "@server/features/auth/middleware";
import { authMiddleware } from "@server/middleware/auth";
import { login } from "./controllers/login"; 
import { register } from "./controllers/register";
import { changePassword } from "./controllers/changePassword";
import { refreshToken } from "./controllers/refreshToken";
import { forgotPassword } from "./controllers/forgotPassword";
import { resetPassword } from "./controllers/resetPassword";
import { logout } from "./controllers/logout";
import { getCurrentUser } from "./controllers/getCurrentUser";

const router = Router(); 

// Public authentication routes
router.post("/register", validateRegisterInput, register);
router.post("/login", validateLoginInput, login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

router.post("/logout", authMiddleware, logout);
router.get("/me", authMiddleware, getCurrentUser);
router.put("/change-password", authMiddleware, changePassword);
router.post("/refresh-token", authMiddleware, refreshToken);

export const authRoutes = router;
