import { Router } from "express";


import {listProducts, updateProduct, createProduct,  addToCart} from "../controllers/product.controller.js";

const router = Router(); 

router.route('/:id').patch(updateProduct);
router.route('/').post(createProduct);
router.route('/').get(listProducts);
router.route('/cart').post(addToCart);


export default router;