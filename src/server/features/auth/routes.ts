import {Router} from "express";
import {validateChangePassword, validateLoginInput, validateResetPassword} from "@features/auth/middleware";
import signInLimiter from "@features/auth/middleware/signInLimiter";
import {validateUser} from "@features/users/middleware";
import {authMiddleware, requireRole} from "@server/middleware/auth";
import {signIn} from "./controllers/signIn";
import {register} from "./controllers/register";
import {changePassword} from "./controllers/changePassword";
import {refreshUserToken} from "./controllers/refreshToken";
import {forgotPassword} from "./controllers/forgotPassword";
import {resetPassword} from "./controllers/resetPassword";
import {signOut} from "./controllers/signOut";
import {getCurrentUser} from "./controllers/getCurrentUser";
import {getSignInOptions} from "./controllers/getSignInOptions";
import {verifyUserToken} from "@features/auth/controllers/verifyToken";

const router = Router();

// Public authentication routes
router.get("/sign-in-options", getSignInOptions);
router.post("/sign-in", signInLimiter, validateLoginInput, signIn);
router.post("/sign-out", signOut);
router.post("/refresh", refreshUserToken);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", validateResetPassword, resetPassword);

router.post("/register", authMiddleware, requireRole("Admin"), validateUser, register);
router.get("/me", authMiddleware, getCurrentUser);
router.put("/change-password", authMiddleware, validateChangePassword, changePassword);
router.get("/verify", authMiddleware, verifyUserToken);

export const authRoutes = router;
