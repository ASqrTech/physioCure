const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController.js');
const auth = require('../middleware/auth');

// Public routes
router.post('/users/login', userController.loginUser);
router.post('/users', userController.createUser);

// Protected routes
router.get('/users', auth, userController.getAllUsers);
router.get('/users/email', auth, userController.getUserByEmail);
router.get('/users/me', auth, userController.getCurrentUser);
router.get('/users/:id', auth, userController.getUserById);
router.put('/users/:id', auth, userController.updateUser);
router.delete('/users/:id', auth, userController.deleteUser);
router.patch('/update-profile', auth, userController.updateProfile);

module.exports = router;
