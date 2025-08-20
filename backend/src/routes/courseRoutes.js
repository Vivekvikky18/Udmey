const express = require('express');
const { body } = require('express-validator');
const {
  createCourse,
  updateCourse,
  deleteCourse,
  getCourse,
  listCourses,
  addLesson,
  enrollmentsForInstructor,
} = require('../controllers/courseController');
const { authenticateUser, authorizeRoles } = require('../middleware/auth');

const router = express.Router();

router.get('/', listCourses);
router.get('/:id', getCourse);

router.post(
  '/',
  authenticateUser,
  authorizeRoles('instructor', 'admin'),
  [body('title').isString().isLength({ min: 3 }), body('description').isString(), body('priceCents').isInt({ min: 0 })],
  createCourse
);

router.patch('/:id', authenticateUser, authorizeRoles('instructor', 'admin'), updateCourse);
router.delete('/:id', authenticateUser, authorizeRoles('instructor', 'admin'), deleteCourse);
router.post('/:id/lessons', authenticateUser, authorizeRoles('instructor', 'admin'), addLesson);
router.get('/instructor/enrollments/me', authenticateUser, authorizeRoles('instructor', 'admin'), enrollmentsForInstructor);

module.exports = router;

