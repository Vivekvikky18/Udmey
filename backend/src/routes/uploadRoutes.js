const express = require('express');
const { authenticateUser, authorizeRoles } = require('../middleware/auth');
const { getUploadUrl, getStreamUrl } = require('../controllers/uploadController');

const router = express.Router();

router.get('/s3-url', authenticateUser, authorizeRoles('instructor', 'admin'), getUploadUrl);
router.get('/stream-url', authenticateUser, getStreamUrl);

module.exports = router;

