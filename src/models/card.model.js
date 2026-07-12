import mongoose, {Schema} from 'mongoose';

const cartSchema = new Schema({
    userId: {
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

export const Cart = mongoose.model('Cart', cartSchema);