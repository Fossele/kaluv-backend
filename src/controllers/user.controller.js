import mongoose from "mongoose";
import { Cart } from "../models/card.model.js";
import { User } from "../models/user.model.js";
import createToken from "../utils/createToken.js";
import nodemailer from "nodemailer";
//import crypto from 'crypto';
//https://www.mindstudio.ai/blog/how-to-add-authentication-web-app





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

        const user = await User.create({ username, email: email.toLowerCase(), password: password, role: 'seller' });
        const token = createToken(user._id);
        res.cookie('token', token, {
            maxAge: 7 * 24 * 60 * 60,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({ message: 'New seller successfully created.', user: { id: user._id, username: user.username, email: user.email, role: user.role } })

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
            return res.status(405).json({ message: "Wrong password." });
        }

        const token = createToken(user._id);
        res.cookie('token', token, {
            maxAge: 7 * 24 * 60 * 60 * 60,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({ message: 'User successfully logged in.', user: { id: user._id, role: user.role } });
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

const deleteUser = async (req, res) => {
    try {

        if (Object.keys(req.params) == 0) {
            return res.status(404).json({ message: "No id provided." });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({ message: "Invalid ID format." });
        }

        const deleted = await User.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "User do not exists." })
        }

        if (deleted.role == 'customer') {//if user is a customer his cart needs to be deleted too
            await Cart.findOneAndDelete({userId: deleted._id})
            return res.status(200).json({ message: 'User successfully deleted.', data: { deleted } })
        }

        return res.status(200).json({ message: 'User successfully deleted.', data: { deleted } })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error.' });
    }
}
/*
const sendVerificationEmail = async (userId, email) => {
    try {
        const code = crypto.randomBytes(32).toString('hex');
        const expiresIn = new Date(Date.now()+60*60*1000) //1 hour to expires
        await 
    
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' });
    }
}


*/
export {
    logOut, logIn, register, registerAsSeller
}