
import type { Note } from "../types/d";
import Button from "./Button";

interface NoteCardProps {
  note: Note;
  onDelete: (id?: string) => void;
}

export default function NoteCard({ note, onDelete }: NoteCardProps) {
  return (
    <div className="bg-white border rounded-lg p-4 hover:shadow-sm transition-shadow">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <h3 className="font-medium text-gray-900 mb-1">{note.title}</h3>
          <p className="text-gray-600 text-sm">{note.body}</p>
        </div>
        <Button 
          onClick={() => onDelete(note._id)} 
          
          className="text-red-500 border-red-200 hover:bg-red-50 px-3 py-1 text-sm"
        >
          Delete
        </Button>
      </div>
    </div>
  );
}
