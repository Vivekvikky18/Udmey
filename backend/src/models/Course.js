const mongoose = require('mongoose');

const LessonSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    videoUrl: { type: String },
    durationSeconds: { type: Number, default: 0 },
    order: { type: Number, default: 0 },
    freePreview: { type: Boolean, default: false },
  },
  { _id: false }
);

const CourseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    description: { type: String, required: true },
    thumbnailUrl: { type: String },
    category: { type: String, index: true },
    language: { type: String, default: 'en' },
    priceCents: { type: Number, required: true, min: 0 },
    currency: { type: String, default: 'USD' },
    instructor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    lessons: { type: [LessonSchema], default: [] },
    published: { type: Boolean, default: false, index: true },
    approved: { type: Boolean, default: false, index: true },
    averageRating: { type: Number, default: 0 },
    ratingsCount: { type: Number, default: 0 },
    studentsEnrolled: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Course = mongoose.model('Course', CourseSchema);
module.exports = Course;

