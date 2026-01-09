const express = require('express');

const {registerController, loginController,updateUserController , deleteUserController} = require('../controllers/userController');
const auth= require('../middleware/authMiddleware');

const router = express.Router();

// Route for user registration
router.post('/register', registerController);
router.post('/login', loginController);
router.put('/update/:id', auth, updateUserController);
router.delete('/delete/:id', auth, deleteUserController);

module.exports = router;