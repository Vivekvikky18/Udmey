const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: { type: String, maxlength: 1000 },
  },
  { timestamps: true }
);

ReviewSchema.index({ course: 1, user: 1 }, { unique: true });

const Review = mongoose.model('Review', ReviewSchema);
module.exports = Review;

