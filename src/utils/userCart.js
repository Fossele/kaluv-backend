import { Cart } from "../models/card.model.js";
import { User } from "../models/user.model.js";

const userCart = async (userId) => {
    const cart = await Cart.findOne({ userId: userId });

    if (!cart) {
        console.log("User id is incorrect");
    }
    return cart;
}

export {userCart};