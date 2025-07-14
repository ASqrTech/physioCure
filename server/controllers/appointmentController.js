const Appointment = require('../models/appointmentModel');
const User = require('../models/User');

const appointmentController = {
    createAppointment: async (req, res) => {
        try {
            const { physiotherapistId, date, time, condition, notes, phone, name, email } = req.body;
            const user = await User.findById(req.user.id).select('name email phone');

            // Check if physiotherapist exists
            const physio = await User.findOne({ 
                _id: physiotherapistId, 
                role: 'physio' 
            });

            if (!physio) {
                return res.status(404).json({ msg: "Physiotherapist not found" });
            }

            // Check if appointment time is available
            const existingAppointment = await Appointment.findOne({
                physiotherapistId,
                date: new Date(date),
                time,
                status: { $ne: 'cancelled' }
            });

            if (existingAppointment) {
                return res.status(400).json({ 
                    msg: "This time slot is already booked. Please select another time."
                });
            }

            // Save the uploaded file name if present
            const prescriptionFile = req.file ? req.file.filename : null;

            const newAppointment = new Appointment({
                userId: req.user.id,
                physiotherapistId,
                name: name || user.name,
                email: email || user.email,
                phone: phone || user.phone,
                date: new Date(date),
                time,
                condition,
                notes,
                prescriptionFile // <-- Save the file name here
            });

            await newAppointment.save();

            // Populate physio and user details
            const populatedAppointment = await Appointment.findById(newAppointment._id)
                .populate('physiotherapistId', 'name email specialization')
                .populate('userId', 'name email phone');

            res.status(201).json({
                success: true,
                msg: "Appointment booked successfully!",
                appointment: populatedAppointment
            });

        } catch (err) {
            console.error('Appointment creation error:', err);
            res.status(500).json({ 
                success: false,
                msg: err.message 
            });
        }
    },

    getAppointments: async (req, res) => {
        try {
            let query = {};
            
            // Set query based on user role
            if (req.user.role === 'physio') {
                query.physiotherapistId = req.user.id;
            } else {
                query.userId = req.user.id;
            }

            const appointments = await Appointment.find(query)
                // Expand the populate fields to include all necessary physio information
                .populate({
                    path: 'physiotherapistId',
                    select: 'name email phone specialization consultationFee location',
                    model: 'User'
                })
                .populate('userId', 'name email phone')
                .sort({ date: 1, time: 1 });

            // Log the populated data to verify
            console.log('Populated appointments:', appointments.map(app => ({
                id: app._id,
                physioName: app.physiotherapistId?.name,
                physioSpecialization: app.physiotherapistId?.specialization
            })));

            res.json({
                success: true,
                count: appointments.length,
                appointments: appointments.map(app => ({
                    ...app._doc,
                    physiotherapist: {
                        name: app.physiotherapistId?.name || 'Not assigned',
                        email: app.physiotherapistId?.email,
                        phone: app.physiotherapistId?.phone,
                        specialization: app.physiotherapistId?.specialization,
                        consultationFee: app.physiotherapistId?.consultationFee,
                        location: app.physiotherapistId?.location
                    }
                }))
            });

        } catch (err) {
            console.error('Error fetching appointments:', err);
            res.status(500).json({
                success: false,
                msg: err.message
            });
        }
    },

    updateAppointmentStatus: async (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;

            // Only physios can update appointment status
            if (req.user.role !== 'physio') {
                return res.status(403).json({
                    success: false,
                    msg: "Only physiotherapists can update appointment status"
                });
            }

            const appointment = await Appointment.findOneAndUpdate(
                { _id: id, physiotherapistId: req.user.id },
                { status },
                { new: true }
            ).populate('userId', 'name email phone')
              .populate('physiotherapistId', 'name email specialization');

            if (!appointment) {
                return res.status(404).json({
                    success: false,
                    msg: "Appointment not found"
                });
            }

            res.json({
                success: true,
                msg: `Appointment ${status} successfully`,
                appointment
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                msg: err.message
            });
        }
    },

    cancelAppointment: async (req, res) => {
        try {
            const { id } = req.params;
            
            // Allow both user and physio to cancel appointments
            const query = req.user.role === 'physio' 
                ? { _id: id, physiotherapistId: req.user.id }
                : { _id: id, userId: req.user.id };

            const appointment = await Appointment.findOneAndUpdate(
                query,
                { status: 'cancelled' },
                { new: true }
            ).populate('userId', 'name email phone')
             .populate('physiotherapistId', 'name email specialization');

            if (!appointment) {
                return res.status(404).json({
                    success: false,
                    msg: "Appointment not found"
                });
            }

            res.json({
                success: true,
                msg: "Appointment cancelled successfully",
                appointment
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                msg: err.message
            });
        }
    },

    updateArrival: async (req, res) => {
        try {
            const { id } = req.params;
            const { arrived } = req.body;

            const appointment = await Appointment.findOneAndUpdate(
                { _id: id, userId: req.user.id, status: 'confirmed' },
                { physioArrived: arrived },
                { new: true }
            ).populate('physiotherapistId', 'name email specialization');

            if (!appointment) {
                return res.status(404).json({
                    success: false,
                    msg: "Appointment not found"
                });
            }

            res.json({
                success: true,
                msg: "Arrival status updated successfully",
                appointment
            });

        } catch (err) {
            res.status(500).json({
                success: false,
                msg: err.message
            });
        }
    },

    getMyPatients: async (req, res) => {
        try {
            // Get all unique patients from appointments where this physio is assigned
            const patients = await Appointment.aggregate([
                // Match appointments for this physiotherapist
                { $match: { physiotherapistId: req.user.id } },
                
                // Group by patient (userId)
                { $group: {
                    _id: '$userId',
                    name: { $first: '$name' },
                    email: { $first: '$email' },
                    phone: { $first: '$phone' },
                    lastAppointment: { $max: '$date' },
                    visitCount: { $sum: 1 },
                    appointments: { $push: '$$ROOT' }
                }},
                
                // Sort by most recent appointment
                { $sort: { lastAppointment: -1 } }
            ]);

            res.json({
                success: true,
                patients: patients.map(p => ({
                    _id: p._id,
                    name: p.name,
                    email: p.email,
                    phone: p.phone,
                    lastAppointment: p.lastAppointment,
                    visitCount: p.visitCount
                }))
            });

        } catch (err) {
            console.error('Error fetching patients:', err);
            res.status(500).json({
                success: false,
                msg: 'Error fetching patients'
            });
        }
    }
};

module.exports = appointmentController;