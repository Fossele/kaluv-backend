import { Product } from "../models/payment.model.js";


const createProduct = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(404).json({ message: "username, password or email is missing." });
        }

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            res.status(404).json({ message: "User already exists." })
        }

        const user = await User.create({ username, email: email.toLowerCase(), password });
        const token = createToken(user._id);
        res.cookie('token', token,  {
            maxAge: 7* 24* 60* 60,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"  
            });

        return res.status(200).json({ message: 'User successfully created.', user: { id: user._id, username: user.username, email: user.email } })

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal server error' })
    }
}