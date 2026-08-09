import { Router } from "express";
import { logIn, register, logOut, registerAsSeller } from "../controllers/user.controller.js";
import { protectedRoute } from "../middleware/auth.js";
import { loginLimiter } from "../utils/rateLimit.js";



const router = Router(); 

router.route('/register').post(register);
router.route('/register-seller').post(registerAsSeller);
router.route('/login').post(loginLimiter ,logIn);
router.route('/logout').post(protectedRoute, logOut);

export default router;

//all clean and working