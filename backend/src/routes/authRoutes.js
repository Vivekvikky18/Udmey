const express = require('express');
const { body } = require('express-validator');
const { signup, login, me, requestPasswordReset, resetPassword } = require('../controllers/authController');
const { authenticateUser } = require('../middleware/auth');

const router = express.Router();

router.post(
  '/signup',
  [
    body('name').isString().isLength({ min: 2 }),
    body('email').isEmail(),
    body('password').isLength({ min: 6 }),
    body('role').optional().isIn(['student', 'instructor'])
  ],
  signup
);

router.post('/login', [body('email').isEmail(), body('password').isString()], login);
router.get('/me', authenticateUser, me);

router.post('/password/reset/request', [body('email').isEmail()], requestPasswordReset);
router.post('/password/reset', [body('token').isString(), body('password').isLength({ min: 6 })], resetPassword);

module.exports = router;

