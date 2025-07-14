const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required']
    },
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        trim: true
    },
    date: {
        type: Date,
        required: [true, 'Date is required'],
        min: [Date.now, 'Date must be in the future']
    },
    time: {
        type: String,
        required: [true, 'Time is required'],
        validate: {
            validator: function(v) {
                return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
            },
            message: 'Time must be in HH:MM format'
        }
    },
    physiotherapistId: {
        type: String,
        required: [true, 'Physiotherapist ID is required']
    },
    condition: {
        type: String,
        required: [true, 'Condition is required'],
        trim: true,
        minlength: [10, 'Condition description must be at least 10 characters']
    },
    notes: {
        type: String,
        trim: true,
        maxlength: [500, 'Notes cannot exceed 500 characters']
    },
    status: {
        type: String,
        enum: {
            values: ['pending', 'confirmed', 'cancelled'],
            message: '{VALUE} is not a valid status'
        },
        default: 'pending'
    },
    physioArrived: {
        type: Boolean,
        default: undefined
    },
    prescriptionFile: {
        type: String,
        default: null
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Appointment', appointmentSchema);