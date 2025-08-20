const { validationResult } = require('express-validator');
const Review = require('../models/Review');
const Course = require('../models/Course');

async function createOrUpdateReview(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { courseId, rating, comment } = req.body;
  const review = await Review.findOneAndUpdate(
    { course: courseId, user: req.user.id },
    { rating, comment },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  const stats = await Review.aggregate([
    { $match: { course: typeof courseId === 'string' ? new (require('mongoose').Types.ObjectId)(courseId) : courseId } },
    { $group: { _id: '$course', avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ]);
  if (stats.length > 0) {
    await Course.findByIdAndUpdate(courseId, { averageRating: stats[0].avg, ratingsCount: stats[0].count });
  }

  res.status(201).json({ review });
}

async function listCourseReviews(req, res) {
  const { courseId } = req.params;
  const reviews = await Review.find({ course: courseId })
    .sort('-createdAt')
    .limit(100)
    .populate('user', 'name avatarUrl');
  res.json({ reviews });
}

module.exports = { createOrUpdateReview, listCourseReviews };

