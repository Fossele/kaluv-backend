import mongoose, { Schema } from "mongoose";

const orderSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'User'
    },
    items: {
        type: [String],
        require: true
    },
    totalAmount: {
        type: mongoose.Schema.Types.Decimal128,      
        require: true
    },
    shippingAddress:{
        type: String,
        default: 'Not available'
    },
    status: {
        type: String,
        enum: ['succeeded', 'failed']
    }
});

export const Order = mongoose.model('Order', orderSchema);