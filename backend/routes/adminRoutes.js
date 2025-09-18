const express = require('express');
const { getUsers, getAllNotes, deleteAnyNote } = require('../controllers/adminController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const router = express.Router();

// All admin routes are protected and require admin privileges
router.use(protect);
router.use(admin);

router.get('/users', getUsers);
router.get('/notes', getAllNotes);
router.delete('/notes/:id', deleteAnyNote);

module.exports = router;