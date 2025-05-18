const express = require('express');
const router = express.Router();
const physioController = require('../controllers/physioController');
const auth = require('../middleware/auth');

// Auth routes
router.post('/register', physioController.register);
router.post('/login', physioController.login);

// Protected routes
router.get('/dashboard', auth, (req, res) => {
    res.json({ msg: "Physio dashboard access granted" });
});

// Get physio by email
router.get('/profile/email/:email', auth, physioController.getPhysioByEmail);

// Get all physios
router.get('/all', auth, physioController.getAllPhysios);

// Update physio profile
router.put('/update/:id', auth, physioController.updateProfile);

// Add new routes for availability
router.get('/availability/:id', auth, physioController.getAvailability);
router.get('/check-slot/:id', auth, physioController.checkSlotAvailability);

module.exports = router;