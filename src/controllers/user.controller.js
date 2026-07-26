
import { Cart } from "../models/card.model.js";
import { User } from "../models/user.model.js";
import createToken from "../utils/createToken.js";

const register = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(404).json({ message: "username, password or email is missing." });
        }

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(404).json({ message: "User already exists." })
        }

        const user = await User.create({ username, email: email.toLowerCase(), password });
        const cart = await Cart.create({ userId: user._id });
        const token = createToken(user._id);
        res.cookie('token', token, {
            maxAge: 7 * 24 * 60 * 60,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({ message: 'User successfully created.', user: { id: user._id, username: user.username, email: user.email, cartId: cart._id } })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const registerAsSeller = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(404).json({ message: "username, password or email is missing." });
        }

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(404).json({ message: "User already exists." })
        }

        const user = await User.create({ username, email: email.toLowerCase(), password: password, role: 'seller'});
        const token = createToken(user._id);
        res.cookie('token', token, {
            maxAge: 7 * 24 * 60 * 60,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({ message: 'New seller successfully created.', user: { id: user._id, username: user.username, email: user.email, role: user.role} })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}

const logIn = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(401).json({ message: "email and password are required." });
        }

        const user = await User.findOne({ email: email });

        if (!user) {
            return res.status(400).json({ message: "User do not exist." });
        }


        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: "Wrong password." });
        }

        const token = createToken(user._id);
        res.cookie('token', token, {
            maxAge: 7 * 24 * 60 * 60 * 60,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({ message: 'User successfully logged in.', user: {id: user._id , role: user.role} });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' })
    }
}

const logOut = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.status(404).json({ message: "email is missing." });
        }

        const user = await User.findOne({ email: email.toLowerCase() })
        if (!user) {
            return res.status(400).json({ message: "User do not exist." });
        }

        const token = createToken(user._id);
        res.cookie('token', "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            expiresIn: new Date(0)
        });
        return res.status(200).json({ message: "User logged out" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' })
    }
}




export {
    logOut, logIn, register, registerAsSeller
}