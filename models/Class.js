const mongoose = require('mongoose');

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Class name is required'],
      trim: true,
    },
    section: {
      type: String,
      default: 'A',
      trim: true,
    },
    room: {
      type: String,
      default: 'Room 101',
      trim: true,
    },
    capacity: {
      type: Number,
      default: 60,
    },
    teacher: {
      type: String,
      default: 'Prof. Sharma',
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Class', classSchema);
