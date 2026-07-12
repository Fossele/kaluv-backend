import { User } from '../models/User.js';
import jwt from 'jsonwebtoken';

export const protectedRoute = async (req, res, next) => {
    try {

        const token = req.cookies.token;
        if (!token) return res.status(401).json({ message: "Not authorized" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = await User.findById(decoded.id).select('-password');

        next();
    } catch (error) {
        res.status(401).json({ message: "Token verification failed" });
    }
};

export default protectedRoute;