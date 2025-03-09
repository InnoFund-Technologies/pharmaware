import {Router} from "express";
import {validateLoginInput, validateRegisterInput,} from "@features/auth/middleware";
import {authMiddleware} from "@server/middleware/auth";
import {signIn} from "./controllers/signIn";
import {register} from "./controllers/register";
import {changePassword} from "./controllers/changePassword";
import {refreshUserToken} from "./controllers/refreshToken";
import {forgotPassword} from "./controllers/forgotPassword";
import {resetPassword} from "./controllers/resetPassword";
import {signOut} from "./controllers/signOut";
import {getCurrentUser} from "./controllers/getCurrentUser";
import {verifyUserToken} from "@features/auth/controllers/verifyToken";

const router = Router();

// Public authentication routes
router.post("/register", validateRegisterInput, register);
router.post("/signIn", validateLoginInput, signIn);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);

router.post("/signOut", authMiddleware, signOut);
router.get("/me", authMiddleware, getCurrentUser);
router.put("/change-password", authMiddleware, changePassword);
router.post("/refresh-token", authMiddleware, refreshUserToken);
router.get("/verify-token", authMiddleware, verifyUserToken);

export const authRoutes = router;
