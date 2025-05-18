const router = require('express').Router();
const appointmentController = require('../controllers/appointmentController');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');

// Create appointment (users only)
router.post('/create', 
    auth, 
    checkRole(['user']), 
    appointmentController.createAppointment
);

// Get appointments (both users and physios)
router.get('/my-appointments', 
    auth, 
    appointmentController.getAppointments
);

// Update appointment status (physios only)
router.patch('/status/:id', 
    auth, 
    checkRole(['physio']), 
    appointmentController.updateAppointmentStatus
);

// Cancel appointment (both users and physios)
router.patch('/cancel/:id', 
    auth, 
    appointmentController.cancelAppointment
);

// Update arrival status (users only)
router.patch('/update-arrival/:id',
    auth,
    checkRole(['user']),
    appointmentController.updateArrival
);

// Get patients (physios only)
router.get('/my-patients',
    auth,
    checkRole(['physio']),
    appointmentController.getMyPatients
);

module.exports = router;