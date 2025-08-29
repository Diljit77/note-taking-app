import express from 'express';
import { body } from 'express-validator';
import { sendOTP, verifyOTP, googleAuth } from '../controller/authController.js';
import { validate } from '../middleware/validation.js';

const router = express.Router();

router.post('/send-otp', [
  body('email').isEmail().normalizeEmail(),
  body('name').optional().trim().isLength({ min: 1 }),
  body('dob').optional().isISO8601()
], validate, sendOTP);

router.post('/login-otp', [
  body('email').isEmail().normalizeEmail(),
  body('otp').isLength({ min: 6, max: 6 }).isNumeric()
], validate, verifyOTP);

router.post('/verify-otp', [
  body('email').isEmail().normalizeEmail(),
  body('otp').isLength({ min: 6, max: 6 }).isNumeric(),
  body('name').optional().trim().isLength({ min: 1 }),
  body('dob').optional().isISO8601()
], validate, verifyOTP);

router.post('/google', googleAuth);

export default router;