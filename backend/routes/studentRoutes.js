const express = require('express');
const mongoose = require('mongoose');
const Student = require('../models/Student');

const router = express.Router();

// Create a student
router.post('/', async (req, res) => {
  try {
    const { name, age, course, branch } = req.body;
    if (!name || age === undefined || !course || !branch) {
      return res.status(400).json({ message: 'name, age, course and branch are required' });
    }
    const student = await Student.create({ name, age, course, branch });
    return res.status(201).json(student);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// Get all students
router.get('/', async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

// Update a student
router.put('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid student ID' });
    }
    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!updatedStudent) return res.status(404).json({ message: 'Student not found' });
    return res.status(200).json(updatedStudent);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

// Delete a student
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: 'Invalid student ID' });
    }
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (!deletedStudent) return res.status(404).json({ message: 'Student not found' });
    return res.status(200).json({ message: 'Student deleted successfully', student: deletedStudent });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
