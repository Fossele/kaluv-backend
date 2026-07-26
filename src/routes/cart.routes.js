

import { Router } from "express";


import { addToCart} from "../controllers/cart.controller.js";
import { protectedRoute, restrictTo } from "../middleware/auth.js";

const router = Router(); 


router.route('/').post(protectedRoute,restrictTo('customer'), addToCart);


export default router;