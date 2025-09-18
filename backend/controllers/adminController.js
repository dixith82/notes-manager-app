const User = require('../models/User');
const Note = require('../models/Note');

// @desc    Get all users
// @route   GET /api/admin/users
const getUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error while fetching users' });
  }
};

// @desc    Get all notes from all users
// @route   GET /api/admin/notes
const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find()
      .populate('user', 'email')
      .sort({ createdAt: -1 });
    res.json(notes);
  } catch (error) {
    console.error('Get all notes error:', error);
    res.status(500).json({ message: 'Server error while fetching all notes' });
  }
};

// @desc    Delete any note (admin privilege)
// @route   DELETE /api/admin/notes/:id
const deleteAnyNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await Note.findById(id);
    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    await Note.findByIdAndDelete(id);
    res.json({ message: 'Note deleted successfully by admin' });
  } catch (error) {
    console.error('Admin delete note error:', error);
    res.status(500).json({ message: 'Server error while deleting note' });
  }
};

module.exports = {
  getUsers,
  getAllNotes,
  deleteAnyNote,
};