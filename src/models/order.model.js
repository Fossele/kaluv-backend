import mongoose, { Schema } from "mongoose";
import { paymentSchema } from "./payment.model";

const orderItemSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    }, 
    description: {
        type: String,
        required: true,
        trim: true
    }, price: {
        type: Number,
        require: true,      
    }, quantity: {
        type: Number,
        default: 1
    }
}, {timestamps: true}, {_id: false});



const orderSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'User'
    }, username:{
        type: String,
        trim: true,
        required: true
    },items: {
        type: [orderItemSchema],
        ref: 'CartItem',
        require: true
    },
    paymentInfo: {
        type: paymentSchema,     
        require: true
    },
    shippingAddress:{
        type: String,
        default: 'Not available'
    },
    status: {
        type: String,
        enum: ['PENDING', 'PAID', 'DELIVERED','PROCESSING', 'CANCELLED', 'REFUNDED'], // delivered status and refunds for later on
        default: 'PENDING',
        trim: true
    }
});
export const OrderItem = mongoose.model('OrderItem', orderItemSchema);
export const Order = mongoose.model('Order', orderSchema);