import { Router } from "express";
import { logIn, register, logOut } from "../controllers/user.controller.js";

const router = Router(); 

router.route('/register').post(register);
router.route('/register-seller').post(register);
router.route('/login').post(logIn);
router.route('/logout').post(logOut);

export default router;