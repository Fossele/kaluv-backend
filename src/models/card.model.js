import mongoose, {Schema} from 'mongoose';

const cartSchema = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    }, 
     
    status: {
        type: String,
        enum: ['active', 'completed'],
        default: 'active'
    }
}, {timestamps: true}); 

const cartItemSchema = new Schema({
    cart:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cart',
        required: true, 
        

    }, product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true, 
    }, 
})

export const Cart = mongoose.model('Cart', cartSchema);