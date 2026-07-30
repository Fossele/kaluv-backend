

import { Router } from "express";


import {  addItemToCart, removeItemFromCart, getUserCart, clearUserCart} from "../controllers/cart.controller.js";
import { protectedRoute, restrictTo } from "../middleware/auth.js";

const router = Router(); 

router.route("/").get(protectedRoute,restrictTo('customer'), getUserCart);
router.route('/').post(protectedRoute,restrictTo('customer'), addItemToCart);
router.route('/:id').delete(protectedRoute,restrictTo('customer'), removeItemFromCart);
router.route("/").delete(protectedRoute,restrictTo('customer'), clearUserCart);

export default router;