import mongoose, {Schema} from 'mongoose';

const productSchema = new Schema({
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
        type: mongoose.Schema.Types.Decimal128,
        require: true, 
        
    }
}, {timestamps: true}); 

export const Product = mongoose.model('Product', productSchema);