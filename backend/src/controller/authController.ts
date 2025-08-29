import type{ Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/Usermodel.js';
import { JWT_SECRET, JWT_EXPIRES_IN } from "../utils/config";

import { sendOTPEmail } from '../utils/emailService.js';


const otpStore = new Map<string, { otp: string; expiresAt: number }>();
 const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};
export const sendOTP = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, name, dob } = req.body;

 
    let user = await User.findOne({ email });
    if (!user && !name) {
      res.status(400).json({ message: 'Name is required for new users. please signup first' });
      return;
    }

    const otp = generateOTP();
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes

    otpStore.set(email, { otp, expiresAt });

    await sendOTPEmail(email, otp);

    res.json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Send OTP error:', error);
    res.status(500).json({ message: 'Failed to send OTP' });
  }
};

export const verifyOTP = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, otp, name, dob } = req.body;


    const storedData = otpStore.get(email);
    if (!storedData || storedData.otp !== otp) {
      res.status(400).json({ message: 'Invalid OTP' });
      return;
    }


    if (Date.now() > storedData.expiresAt) {
      otpStore.delete(email);
      res.status(400).json({ message: 'OTP has expired' });
      return;
    }

  
    otpStore.delete(email);

 
    let user = await User.findOne({ email });
    if (!user) {
      user = new User({ 
        email, 
        name, 
        dob: dob ? new Date(dob) : undefined 
      });
      await user.save();
    }


const token = jwt.sign(
  { userId: user._id },
  JWT_SECRET,
  { expiresIn: JWT_EXPIRES_IN } 
);


    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ message: 'Failed to verify OTP' });
  }
};

export const googleAuth = async (req: Request, res: Response): Promise<void> => {
  try {

    res.status(501).json({ message: 'Google authentication not implemented yet' });
  } catch (error) {
    console.error('Google auth error:', error);
    res.status(500).json({ message: 'Google authentication failed' });
  }
};