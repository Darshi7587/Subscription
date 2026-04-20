import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Subscription Name is required'],
        trim: true,
        minLength: 2,
        maxLength: 100,
    },

    price: {
        type: Number,
        required: [true, 'Subscription Price is required'],
        min: [0, 'Subscription Price must be a positive number'],
    },

    currency: {
        type: String,
        enum: ['USD', 'EUR', 'GBP', 'INR', 'JPY', 'AUD', 'CAD'],
        default: 'USD',
    },

    frequency: {
        type: String,
        enum: ['daily', 'weekly', 'monthly', 'yearly'],
    },

    category: {
        type: String,
        enum: ['entertainment', 'utilities', 'education', 'health', 'sports', 'news', 'other'],
        required: [true, 'Subscription Category is required'],
    },

    paymentMethod: {
        type: String,
        required: [true, 'Payment Method is required'],
        trim: true,
    },

    status: {
        type: String,
        enum: ['active', 'inactive', 'cancelled', 'paused'],
        default: 'inactive',
    },

    // ✅ NOW INSIDE SCHEMA
    startDate: {
        type: Date,
        required: [true, 'Subscription Start Date is required'],
        validate: {
            validator: function (value) {
                return value <= new Date();
            },
            message: 'Start date cannot be in the future'
        }
    },

    renewalDate: {
        type: Date,
        required: [true, 'Subscription Renewal Date is required'],
        validate: {
            validator: function (value) {
                return value > this.startDate;
            },
            message: 'Renewal Date must be after Start Date'
        }
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Subscription must be associated with a User']
    }

}, {
    timestamps: true
});

const Subscription = mongoose.model('Subscription', subscriptionSchema);
export default Subscription;
