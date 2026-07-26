import { Router } from "express";


import {listProducts, updateProduct, createProduct,  addToCart} from "../controllers/product.controller.js";
import { protectedRoute, restrictTo } from "../middleware/auth.js";

const router = Router(); 

router.route('/:id').patch(protectedRoute, restrictTo('seller'), updateProduct);
router.route('/').post(protectedRoute, restrictTo('seller'), createProduct);
router.route('/').get(protectedRoute, listProducts);
router.route('/cart').post(protectedRoute,restrictTo('customer'), addToCart);


export default router;