const mongoose = require('mongoose');

const timeTableSchema = new mongoose.Schema(
  {
    day: {
      type: String,
      required: true,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    },
    period: {
      type: Number,
      required: true,
    },
    time: {
      type: String,
      default: '09:00 AM - 10:00 AM',
    },
    className: {
      type: String,
      required: true,
    },
    subject: {
      type: String,
      required: true,
    },
    teacher: {
      type: String,
      required: true,
    },
    room: {
      type: String,
      default: 'Lab 2 / Room 101',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('TimeTable', timeTableSchema);
