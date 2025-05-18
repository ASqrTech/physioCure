const User = require('../models/User');
const Appointment = require('../models/appointmentModel');
const jwt = require('jsonwebtoken');

const physioController = {
    // Register physiotherapist
    register: async (req, res) => {
        try {
            const { name, email, password, specialization } = req.body;

            // Check if physio exists
            const existingPhysio = await User.findOne({ 
                email: email.toLowerCase(),
                role: 'physio'
            });

            if (existingPhysio) {
                return res.status(400).json({ msg: "Email already registered" });
            }

            // Create new physio
            const newPhysio = new User({
                name,
                email: email.toLowerCase(),
                password,
                role: 'physio',
                specialization
            });

            await newPhysio.save();

            res.status(201).json({
                msg: "Registration successful",
                physio: {
                    id: newPhysio._id,
                    name: newPhysio.name,
                    email: newPhysio.email,
                    specialization: newPhysio.specialization
                }
            });
        } catch (err) {
            console.error('Registration error:', err);
            res.status(500).json({ msg: "Registration failed" });
        }
    },

    // Login physiotherapist
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            const physio = await User.findOne({ 
                email: email.toLowerCase(),
                role: 'physio'
            });

            if (!physio) {
                return res.status(401).json({ msg: "Invalid credentials" });
            }

            const isMatch = physio.password === password;
            if (!isMatch) {
                return res.status(401).json({ msg: "Invalid credentials" });
            }

            const token = jwt.sign(
                { id: physio._id, role: 'physio' },
                process.env.JWT_SECRET,
                { expiresIn: '1d' }
            );

            res.json({
                token,
                user: {
                    id: physio._id,
                    name: physio.name,
                    email: physio.email,
                    specialization: physio.specialization,
                    role: 'physio'
                }
            });
        } catch (err) {
            console.error('Login error:', err);
            res.status(500).json({ msg: "Server error" });
        }
    },

    // Get all physiotherapists
    getAllPhysios: async (req, res) => {
        try {
            const physios = await User.find({ role: 'physio' })
                .select('-password')
                .sort({ name: 1 });

            res.json({
                success: true,
                count: physios.length,
                physios
            });
        } catch (err) {
            console.error('Error fetching physios:', err);
            res.status(500).json({ msg: "Error fetching physiotherapists" });
        }
    },

    // Get physio profile
    getProfile: async (req, res) => {
        try {
            const physio = await User.findOne({ 
                _id: req.user.id, 
                role: 'physio' 
            }).select('-password');

            if (!physio) {
                return res.status(404).json({ msg: "Physiotherapist not found" });
            }

            res.json({
                success: true,
                physio
            });
        } catch (err) {
            console.error('Error fetching profile:', err);
            res.status(500).json({ msg: "Error fetching profile" });
        }
    },

    // Update physio profile
    updateProfile: async (req, res) => {
        try {
            const { 
                name, 
                email, 
                specialization, 
                phone, 
                consultationFee, 
                location, 
                bio, 
                availabilitySchedule 
            } = req.body;

            const physio = await User.findOneAndUpdate(
                { _id: req.params.id, role: 'physio' },
                { 
                    name,
                    email,
                    specialization,
                    phone,
                    consultationFee,
                    location,
                    bio,
                    availabilitySchedule,
                    updatedAt: Date.now()
                },
                { new: true, runValidators: true }
            ).select('-password');

            if (!physio) {
                return res.status(404).json({ msg: "Physiotherapist not found" });
            }

            res.json({
                success: true,
                msg: "Profile updated successfully",
                physio
            });
        } catch (err) {
            console.error('Error updating profile:', err);
            res.status(500).json({ msg: err.message || "Error updating profile" });
        }
    },

    // Delete physio
    deletePhysio: async (req, res) => {
        try {
            const physio = await User.findOneAndDelete({
                _id: req.params.id,
                role: 'physio'
            });

            if (!physio) {
                return res.status(404).json({ msg: "Physiotherapist not found" });
            }

            res.json({
                success: true,
                msg: "Physiotherapist deleted successfully"
            });
        } catch (err) {
            console.error('Error deleting physio:', err);
            res.status(500).json({ msg: "Error deleting physiotherapist" });
        }
    },

    // Get physio appointments
    getPhysioAppointments: async (req, res) => {
        try {
            const appointments = await Appointment.find({
                physiotherapistId: req.user.id,
                status: { $ne: 'cancelled' }
            })
            .sort({ date: 1, time: 1 })
            .populate('userId', 'name email');

            res.json({
                success: true,
                count: appointments.length,
                appointments
            });
        } catch (err) {
            console.error('Error fetching appointments:', err);
            res.status(500).json({ msg: "Error fetching appointments" });
        }
    },

    // Get physio availability
    getAvailability: async (req, res) => {
        try {
            const physio = await User.findOne(
                { _id: req.params.id, role: 'physio' }
            ).select('availabilitySchedule');

            if (!physio) {
                return res.status(404).json({ msg: "Physiotherapist not found" });
            }

            res.json({
                success: true,
                availabilitySchedule: physio.availabilitySchedule
            });
        } catch (err) {
            console.error('Error fetching availability:', err);
            res.status(500).json({ msg: "Error fetching availability" });
        }
    },

    // Check slot availability
    checkSlotAvailability: async (req, res) => {
        try {
            const { date, time } = req.query;
            const physioId = req.params.id;

            const physio = await User.findOne(
                { _id: physioId, role: 'physio' }
            ).select('availabilitySchedule');

            if (!physio) {
                return res.status(404).json({ msg: "Physiotherapist not found" });
            }

            const dayOfWeek = new Date(date).toLocaleString('en-us', { weekday: 'long' });
            const daySchedule = physio.availabilitySchedule.find(
                schedule => schedule.day === dayOfWeek
            );

            if (!daySchedule) {
                return res.json({ available: false, msg: "No availability for this day" });
            }

            const isTimeInRange = time >= daySchedule.startTime && time <= daySchedule.endTime;

            res.json({
                available: isTimeInRange,
                msg: isTimeInRange ? "Slot available" : "Slot not available"
            });
        } catch (err) {
            console.error('Error checking slot availability:', err);
            res.status(500).json({ msg: "Error checking slot availability" });
        }
    },

    // Get physio by email
    getPhysioByEmail: async (req, res) => {
        try {
            const email = req.params.email;

            // Find physio by email and exclude password
            const physio = await User.findOne({ 
                email, 
                role: 'physio' 
            }).select('-password');

            if (!physio) {
                return res.status(404).json({
                    success: false,
                    msg: "Physiotherapist not found"
                });
            }

            // Return physio data
            res.json({
                success: true,
                physio: {
                    _id: physio._id,
                    name: physio.name,
                    email: physio.email,
                    specialization: physio.specialization,
                    phone: physio.phone,
                    consultationFee: physio.consultationFee,
                    location: physio.location,
                    bio: physio.bio,
                    availabilitySchedule: physio.availabilitySchedule,
                    rating: physio.rating
                }
            });

        } catch (err) {
            console.error('Error fetching physio by email:', err);
            res.status(500).json({
                success: false,
                msg: "Error fetching physiotherapist profile"
            });
        }
    }
};

module.exports = physioController;