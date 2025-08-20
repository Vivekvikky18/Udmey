require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { connectToDatabase } = require('../config/db');
const User = require('../models/User');
const Course = require('../models/Course');

async function main() {
  await connectToDatabase();
  await Promise.all([User.deleteMany({}), Course.deleteMany({})]);

  const admin = await User.create({ name: 'Admin', email: 'admin@example.com', passwordHash: await bcrypt.hash('password', 10), role: 'admin' });
  const instructor = await User.create({ name: 'Instructor', email: 'instructor@example.com', passwordHash: await bcrypt.hash('password', 10), role: 'instructor' });
  const student = await User.create({ name: 'Student', email: 'student@example.com', passwordHash: await bcrypt.hash('password', 10), role: 'student' });

  await Course.create({ title: 'React for Beginners', description: 'Learn React from scratch.', priceCents: 1999, category: 'development', instructor: instructor._id, published: true, approved: true, lessons: [ { title: 'Intro', description: 'Welcome', freePreview: true }, { title: 'Components', description: 'Build components' } ]});

  console.log('Seeded users: admin@example.com, instructor@example.com, student@example.com (password: password)');
  await mongoose.disconnect();
}

main().catch((e) => { console.error(e); process.exit(1); });

