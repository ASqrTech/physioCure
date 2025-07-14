const router = require('express').Router();
const appointmentController = require('../controllers/appointmentController');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');
const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../uploads'));
    },
    filename: function (req, file, cb) {
        // Keep original extension
        const ext = path.extname(file.originalname);
        const basename = path.basename(file.originalname, ext);
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, basename + '-' + uniqueSuffix + ext);
    }
});

const upload = multer({ storage });

// Create appointment (users only)
router.post('/create', 
    auth, 
    checkRole(['user']), 
    upload.single('prescription'),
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

// Serve uploaded files
router.get('/file/:filename', (req, res) => {
    const filePath = path.join(__dirname, '../uploads', req.params.filename);
    res.sendFile(filePath, err => {
        if (err) res.status(404).send('File not found');
    });
});

// View File link (for front-end use)
// <a
//   href={`http://localhost:8080/api/appointment/file/${appointment.prescriptionFile}`}
//   target="_blank"
//   rel="noopener noreferrer"
// >
//   View File
// </a>

module.exports = router;