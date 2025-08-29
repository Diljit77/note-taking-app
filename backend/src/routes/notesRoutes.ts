import express from 'express';
import { body } from 'express-validator';
import { getNotes, createNote, deleteNote } from '../controller/notesController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validation.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getNotes);

router.post('/', [
  body('title').trim().isLength({ min: 1 }).withMessage('Title is required'),
  body('body').optional().trim()
], validate, createNote);

router.delete('/:id', deleteNote);

export default router;