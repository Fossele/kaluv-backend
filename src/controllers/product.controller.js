import mongoose from "mongoose";
import { Product } from "../models/product.model.js";
import { CartItem } from "../models/cartItem.model.js";
import jwt from 'jsonwebtoken';
import { userCart } from "../utils/userCart.js";


const createProduct = async (req, res) => {
    try {
        const { name, description, price } = req.body;
        if (!name || !description || !price) {
            return res.status(404).json({ message: "name, description, price are required." });
        }

        const product = await Product.create({ name, description, price });

        return res.status(200).json({ message: 'Product successfully created.', data: { product: { id: product._id, name: product.name, description: product.description, price: price.product } } });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' })
    }
}




const updateProduct = async (req, res) => {
    try {

        if (Object.keys(req.params) == 0) {
            return res.status(404).json({ message: "No id provided." });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID format." });
        }

        const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });

        if (!updated) {
            return res.status(404).json({ message: "Product do not exist." })
        }

        return res.status(200).json({ message: 'Product successfully updated.', data: { updated } })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}



const listProducts = async (req, res) => {
    try {
        const products = await Product.find();
        if (!products) {
            return res.status(404).json({ message: "No product." });
        }

        return res.status(200).json({ message: 'Found all products in store.', data: { products } });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const addToCart = async (req, res) => {

    try {
        const { productId, quantity } = req.body;

        const user = req.user;


        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({ message: "Invalid productID format." });
        }

        const cart = await userCart(user._id);

        let existing = await CartItem.exists({ productId: productId });

        let cartItem;

        if (!existing) {
            cartItem = await CartItem.create({ cartId: cart._id, productId: productId, quantity: quantity });
            return res.status(200).json({ message: 'Operation successful. Added product to cart', data: { cartItem } });
        }

        cartItem = await CartItem.findOneAndUpdate({ productId: productId }, { $inc: { quantity: quantity }}, {returnDocument: 'after'});

        return res.status(200).json({ message: 'Operation successful. Added product to cart', data: { cartItem } });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}



export {
    listProducts, updateProduct, createProduct, addToCart
}