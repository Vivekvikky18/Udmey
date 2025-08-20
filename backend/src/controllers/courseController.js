const { validationResult } = require('express-validator');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

async function createCourse(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { title, description, priceCents, category, thumbnailUrl, language } = req.body;
  const course = await Course.create({
    title,
    description,
    priceCents,
    category,
    thumbnailUrl,
    language,
    instructor: req.user.id,
    published: false,
    approved: false,
  });
  res.status(201).json({ course });
}

async function updateCourse(req, res) {
  const { id } = req.params;
  const updates = req.body;
  const course = await Course.findOneAndUpdate(
    { _id: id, instructor: req.user.id },
    updates,
    { new: true }
  );
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json({ course });
}

async function deleteCourse(req, res) {
  const { id } = req.params;
  const course = await Course.findOneAndDelete({ _id: id, instructor: req.user.id });
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json({ message: 'Course deleted' });
}

async function getCourse(req, res) {
  const { id } = req.params;
  const course = await Course.findById(id).populate('instructor', 'name avatarUrl');
  if (!course) return res.status(404).json({ message: 'Course not found' });
  res.json({ course });
}

async function listCourses(req, res) {
  const { q, category, minPrice, maxPrice, sort = '-createdAt' } = req.query;
  const filter = { published: true, approved: true };
  if (q) filter.title = { $regex: q, $options: 'i' };
  if (category) filter.category = category;
  if (minPrice || maxPrice) {
    filter.priceCents = {};
    if (minPrice) filter.priceCents.$gte = Number(minPrice);
    if (maxPrice) filter.priceCents.$lte = Number(maxPrice);
  }
  const courses = await Course.find(filter).sort(sort).limit(50).populate('instructor', 'name');
  res.json({ courses });
}

async function addLesson(req, res) {
  const { id } = req.params;
  const { title, description, videoUrl, durationSeconds, freePreview } = req.body;
  const course = await Course.findOne({ _id: id, instructor: req.user.id });
  if (!course) return res.status(404).json({ message: 'Course not found' });
  const order = course.lessons.length;
  course.lessons.push({ title, description, videoUrl, durationSeconds, freePreview, order });
  await course.save();
  res.status(201).json({ course });
}

async function enrollmentsForInstructor(req, res) {
  const courses = await Course.find({ instructor: req.user.id });
  const courseIds = courses.map((c) => c._id);
  const enrollments = await Enrollment.find({ course: { $in: courseIds } })
    .populate('user', 'name email')
    .populate('course', 'title');
  res.json({ enrollments });
}

module.exports = {
  createCourse,
  updateCourse,
  deleteCourse,
  getCourse,
  listCourses,
  addLesson,
  enrollmentsForInstructor,
};

