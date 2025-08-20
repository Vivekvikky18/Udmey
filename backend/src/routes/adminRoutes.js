const express = require('express');
const { authenticateUser, authorizeRoles } = require('../middleware/auth');
const { dashboardStats, approveCourse, rejectCourse } = require('../controllers/adminController');

const router = express.Router();

router.use(authenticateUser, authorizeRoles('admin'));

router.get('/stats', dashboardStats);
router.post('/courses/:id/approve', approveCourse);
router.post('/courses/:id/reject', rejectCourse);

module.exports = router;

