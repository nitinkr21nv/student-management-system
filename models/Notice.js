const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Notice title is required'],
      trim: true,
    },
    category: {
      type: String,
      enum: ['Academic', 'Exam', 'Event', 'General'],
      default: 'General',
    },
    content: {
      type: String,
      required: [true, 'Notice content is required'],
      trim: true,
    },
    postedBy: {
      type: String,
      default: 'Principal / Admin Office',
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Notice', noticeSchema);
