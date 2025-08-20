const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { v4: uuidv4 } = require('uuid');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

const s3 = process.env.AWS_S3_BUCKET
  ? new S3Client({ region: process.env.AWS_REGION, credentials: { accessKeyId: process.env.AWS_ACCESS_KEY_ID, secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY } })
  : null;

async function getUploadUrl(req, res) {
  if (!s3) return res.status(503).json({ message: 'S3 not configured' });
  const { fileType, folder = 'uploads' } = req.query;
  const key = `${folder}/${uuidv4()}`;
  const command = new PutObjectCommand({ Bucket: process.env.AWS_S3_BUCKET, Key: key, ContentType: fileType });
  const url = await getSignedUrl(s3, command, { expiresIn: 60 });
  res.json({ uploadUrl: url, key, publicUrl: `https://${process.env.AWS_S3_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${key}` });
}

module.exports = { getUploadUrl };

async function getStreamUrl(req, res) {
  if (!s3) return res.status(503).json({ message: 'S3 not configured' });
  const { courseId, lessonOrder, key } = req.query;
  // Allow free preview or enrolled users
  const course = await Course.findById(courseId);
  if (!course) return res.status(404).json({ message: 'Course not found' });
  const lesson = course.lessons.find((l) => String(l.order) === String(lessonOrder));
  if (!lesson) return res.status(404).json({ message: 'Lesson not found' });
  if (!lesson.freePreview) {
    const enrolled = await Enrollment.findOne({ user: req.user.id, course: courseId });
    if (!enrolled) return res.status(403).json({ message: 'Access denied' });
  }
  const objectKey = key || (lesson.videoUrl?.split('.amazonaws.com/')[1] || lesson.videoUrl);
  if (!objectKey) return res.status(400).json({ message: 'No object key' });
  const command = new GetObjectCommand({ Bucket: process.env.AWS_S3_BUCKET, Key: objectKey });
  const url = await getSignedUrl(s3, command, { expiresIn: 60 });
  res.json({ url });
}

module.exports.getStreamUrl = getStreamUrl;

