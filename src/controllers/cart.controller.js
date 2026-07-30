
import { userCart } from "../utils/userCart.js";
import { Cart } from "../models/card.model.js";
import { CartItem } from "../models/cartItem.model.js";
import mongoose from "mongoose";
import { Product } from "../models/product.model.js";

/*
## cart.controller.js
Manages the temporary shopping session and items a user intends to buy.

* getCart: Retrieves the current user's cart items and calculates subtotal.
* addItemToCart: Adds a product or increases its quantity in the cart.
* updateCartItemQuantity: Adjusts the specific quantity of an item directly.
* removeItemFromCart: Removes a specific product from the cart.
* clearCart: Empties the entire cart after checkout or by user choice.
*/

const addItemToCart = async (req, res) => {

    try {
        const { productId, quantity } = req.body;

        const user = req.user;
        const product = await Product.findById(productId).lean();


        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({ message: "Invalid productID format." });
        }
        if (quantity > product.quantity) {
            return res.status(400).json({ message: "Not enough products in stocks." });
        }


        const cart = await userCart(user._id);

        let cartItem = await CartItem.findOne({ productId: productId });


        if (!cartItem || cartItem.length == 0) {
            cartItem = await CartItem.create({ cartId: cart._id, productId: productId, quantity: quantity });
            return res.status(200).json({ message: 'Item added to cart', data: { cartItem } });
        }

        if ((cartItem.quantity + quantity) > product.quantity) {
            return res.status(400).json({ message: "Not enough products in stocks." });
        }

        cartItem = await CartItem.findOneAndUpdate({ productId: productId }, { $inc: { quantity: quantity } }, { returnDocument: 'after' });

        if (cartItem.quantity <= 0) {
            cartItem = await CartItem.findOneAndDelete({ productId: productId });
            return res.status(200).json({ message: 'Operation successful. Item ', data: { cartItem } });
        }
        return res.status(200).json({ message: 'Operation successful. Product quantity increased', data: { cartItem } });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const removeItemFromCart = async (req, res) => {
    try {

        const user = req.user;
        if (Object.keys(req.params) == 0) {
            return res.status(400).json({ message: "Id needed." });
        }

        const { id } = req.params;

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({ message: "Invalid productID format." });
        }

        const deleted = await CartItem.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(200).json({ message: 'Not in cart.' });
        }

        return res.status(200).json({ message: 'product removed from cart', data: { deleted } });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}

const getUserCart = async (req, res) => {
    try {

        const user = req.user;
        const cart = await userCart(user._id);

        const cartItems = await CartItem.find({ cartId: cart._id }).lean();
        if (cartItems.length == 0) {
            return res.status(200).json({ message: 'Your cart is empty.', success: false });
        }
        let totalPrice = 0;

        for (let cartItem of cartItems) {
            let product = await Product.findById(cartItem.productId);
            totalPrice += product.price * cartItem.quantity;

            // the price does not depend on the user
            //if a user comes two month later the price of the product may have being updated
            //so the price needs to be taken from the product
        }

        return res.status(200).json({ message: 'All items in user cart.', data: { cartItems, totalPrice }, success: true });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error.', success: false });
    }
}

const clearUserCart = async (req, res) => {
    try {

        const user = req.user;
        const cart = await userCart(user._id);

        const deletedCartItems = await CartItem.deleteMany({ cartId: cart._id });
        if (!deletedCartItems) {
            return res.status(404).json({ message: 'Your cart is already empty. or a bug' });
        }

        return res.status(200).json({ message: 'Cart successfully cleared.', data: { deletedCartItems }, success: true });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error.', success: false });
    }
}

/**
 * * getCart: Retrieves the current user's cart items and calculates subtotal.
* addItemToCart: Adds a product or increases its quantity in the cart.
* updateCartItemQuantity: Adjusts the specific quantity of an item directly.
* removeItemFromCart: Removes a specific product from the cart.
* clearCart: Empties the entire cart after checkout or by user choice.
 */

export {
    addItemToCart, removeItemFromCart, clearUserCart, getUserCart
}
