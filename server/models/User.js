const mongoose = require('mongoose');

const availabilityScheduleSchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    required: true
  },
  startTime: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
      },
      message: 'Start time must be in HH:MM format'
    }
  },
  endTime: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(v);
      },
      message: 'End time must be in HH:MM format'
    }
  }
});

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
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
    role: {
        type: String,
        enum: ['user', 'physio', 'admin'],
        default: 'user'
    },
    // Physio specific fields
    specialization: {
        type: String,
        required: function() {
            return this.role === 'physio';
        }
    },
    qualifications: [{
        degree: {
            type: String,
            required: function() {
                return this.role === 'physio';
            }
        },
        institution: String,
        year: Number
    }],
    experience: {
        type: Number,
        required: function() {
            return this.role === 'physio';
        }
    },
    license: {
        number: {
            type: String,
            required: function() {
                return this.role === 'physio';
            }
        },
        expiryDate: Date
    },
    availabilitySchedule: {
        type: [availabilityScheduleSchema],
        validate: {
            validator: function(schedule) {
                return this.role !== 'physio' || schedule.length > 0;
            },
            message: 'Physiotherapist must have at least one availability slot'
        }
    },
    location: {
        address: String,
        city: String,
        state: String,
        zipCode: String,
        coordinates: {
            latitude: Number,
            longitude: Number
        }
    },
    consultationFee: {
        type: Number,
        required: function() {
            return this.role === 'physio';
        }
    },
    languages: [{
        type: String
    }],
    rating: {
        average: {
            type: Number,
            default: 0
        },
        count: {
            type: Number,
            default: 0
        }
    },
    bio: {
        type: String,
        maxLength: 500
    },
    appointments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Appointment'
    }],
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    phone: { type: String, trim: true },
    address: { type: String, trim: true },
});

module.exports = mongoose.model('User', userSchema);
