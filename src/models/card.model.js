import mongoose, {Schema} from 'mongoose';

const cartSchema = new Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'User'
    }, 
     products: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'Product',
        required: true, 
        trim: true
    }
}, {timestamps: true}); 

export const Cart = mongoose.model('Cart', cartSchema);