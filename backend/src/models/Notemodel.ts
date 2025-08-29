import mongoose, { Document, Schema } from 'mongoose';

export interface INote extends Document {
  title: string;
  body?: string;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const NoteSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  body: {
    type: String,
    required: false
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});
 const Note=mongoose.model<INote>('Note', NoteSchema);
export default Note;
