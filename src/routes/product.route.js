import { Router } from "express";


import {listProducts, updateProduct, createProduct, getProductById, deleteProduct} from "../controllers/product.controller.js";
import { protectedRoute, restrictTo } from "../middleware/auth.js";

const router = Router(); 

router.route('/').post(protectedRoute, restrictTo('seller'), createProduct);
router.route('/:id').patch(protectedRoute, restrictTo('seller'), updateProduct);
router.route('/').get(listProducts); //this is a public route
router.route('/:id').get(protectedRoute, getProductById);
router.route('/:id').delete(protectedRoute, restrictTo("seller admin"), deleteProduct);

//all tested


export default router;