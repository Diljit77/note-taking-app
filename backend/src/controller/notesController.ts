import type { Response } from 'express';
import type { AuthRequest } from '../middleware/auth.js';
import Note from '../models/Notemodel.js';

export const getNotes = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const notes = await Note.find({ userId: req.user!._id }).sort({ createdAt: -1 });
    res.json({ notes });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ message: 'Failed to fetch notes' });
  }
};

export const createNote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, body } = req.body;

    if (!title || !title.trim()) {
      res.status(400).json({ message: 'Title is required' });
      return;
    }

    const note = new Note({
      title: title.trim(),
      body: body?.trim(),
      userId: req.user!._id
    });

    await note.save();
    res.status(201).json({ note });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({ message: 'Failed to create note' });
  }
};

export const deleteNote = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const note = await Note.findOne({ _id: id, userId: req.user!._id });
    if (!note) {
      res.status(404).json({ message: 'Note not found' });
      return;
    }

    await Note.findByIdAndDelete(id);
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ message: 'Failed to delete note' });
  }
};