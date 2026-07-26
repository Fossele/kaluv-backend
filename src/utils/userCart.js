import { Cart } from "../models/card.model.js";


const userCart = async (userId) => {
    const cart = await Cart.findOne({ userId: userId });

    if (!cart) {
        console.log("User id is incorrect");
    }
    return cart;
}

export {userCart};