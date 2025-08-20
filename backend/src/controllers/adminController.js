const Course = require('../models/Course');
const User = require('../models/User');
const Payment = require('../models/Payment');

async function dashboardStats(req, res) {
  const [usersCount, instructorsCount, coursesPending, totalRevenueAgg] = await Promise.all([
    User.countDocuments({}),
    User.countDocuments({ role: 'instructor' }),
    Course.countDocuments({ approved: false }),
    Payment.aggregate([{ $match: { status: 'succeeded' } }, { $group: { _id: null, total: { $sum: '$amountCents' } } }]),
  ]);

  res.json({
    usersCount,
    instructorsCount,
    coursesPendingApproval: coursesPending,
    totalRevenueCents: totalRevenueAgg[0]?.total || 0,
  });
}

async function approveCourse(req, res) {
  const { id } = req.params;
  const course = await Course.findByIdAndUpdate(id, { approved: true, published: true }, { new: true });
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json({ course });
}

async function rejectCourse(req, res) {
  const { id } = req.params;
  const course = await Course.findByIdAndUpdate(id, { approved: false, published: false }, { new: true });
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json({ course });
}

module.exports = { dashboardStats, approveCourse, rejectCourse };

