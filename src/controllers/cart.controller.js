
import { userCart } from "../utils/userCart;js";
import { CartItem } from "../models/cartItem.model.js";
import mongoose from "mongoose";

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
    addToCart
}
