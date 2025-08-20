const express = require('express');
const { body } = require('express-validator');
const { authenticateUser } = require('../middleware/auth');
const { createOrUpdateReview, listCourseReviews } = require('../controllers/reviewController');

const router = express.Router();

router.get('/:courseId', listCourseReviews);
router.post(
  '/',
  authenticateUser,
  [body('courseId').isString(), body('rating').isInt({ min: 1, max: 5 }), body('comment').optional().isString()],
  createOrUpdateReview
);

module.exports = router;

