const mongoose = require("mongoose");

const { Schema, model } = mongoose;

// ================= USER =================

const userSchema = new Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true
    },

    phone: String,

    role: {
        type: String,
        enum: ["user", "admin", "staff"],
        default: "user"
    },

    isActive: {
        type: Boolean,
        default: true
    }

}, { timestamps: true });


// ================= SERVICE =================

const serviceSchema = new Schema({

    name: {
        type: String,
        required: true
    },

    description: String,

    image: String,

    price: {
        type: Number,
        required: true,
        min: 0
    },

    duration: {
        type: Number,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    isActive: {
        type: Boolean,
        default: true
    },
    isPopular: {
        type: Boolean,
        default: true
    }

}, { timestamps: true });


// ================= STAFF =================

const staffSchema = new Schema({

    profile : String,
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true
    },
    speciality: {
        type: String,
        required: true
    },
    services: [{
        type: String,
}],
    isAvailable: {
        type: Boolean,
        default: true
    },

}, { timestamps: true });


// ================= BOOKING =================

const bookingSchema = new Schema({

    customer: {
         type: String,
        required: true
    },

    service: {
         type: String,
        required: true
    },

    staff: {
         type: String,
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    startTime: {
        type: String,
        required: true
    },

    endTime: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: [
            "pending",
            "confirmed",
            "completed",
            "cancelled",
            "rejected"
        ],
        default: "pending"
    },

    notes: String,

    paymentStatus: {
        type: String,
        enum: ["unpaid", "paid", "refunded"],
        default: "unpaid"
    }

}, { timestamps: true });


// ================= REVIEW =================

const reviewSchema = new Schema({

    customer: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    booking: {
        type: Schema.Types.ObjectId,
        ref: "Booking",
        required: true,
        unique: true
    },

    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },

    comment: String

}, { timestamps: true });


// ================= EXPORT MODELS =================

module.exports = {
    User: model("User", userSchema),
    Service: model("Service", serviceSchema),
    Staff: model("Staff", staffSchema),
    Booking: model("Booking", bookingSchema),
    Review: model("Review", reviewSchema)
};