import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import NoteCard from "../components/NoteCard";
import Button from "../components/Button";
import api from "../utils/Api";
import type { Note } from "../types/d";
import top from "../../public/top.png";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const fetchNotes = async () => {
    try {
      const { data } = await api.get("/notes");
      setNotes(data.notes || []);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => { fetchNotes(); }, []);

  const createNote = async () => {
    if (!title) { setErr("Title required"); return; }
    setLoading(true);
    try {
      const { data } = await api.post("/notes", { title, body });
      setNotes((s) => [data.note, ...s]);
      setTitle(""); setBody(""); setErr(null);
    } catch (e:any) {
      setErr(e?.response?.data?.message || "Failed to create note");
    } finally { setLoading(false); }
  };

  const deleteNote = async (id?: string) => {
    if (!id) return;
    try {
      await api.delete(`/notes/${id}`);
      setNotes((s) => s.filter(n => n._id !== id));
    } catch (e) { console.error(e); }
  };

  // Get current time for display
  const [currentTime, setCurrentTime] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 py-4">
        
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <img src={top} alt="logo" className="h-8 w-8" />
            <span className="text-lg font-semibold">HD</span>
          </div>
          
          <div className="text-center">
            <div className="text-sm text-gray-500">{formatTime(currentTime)}</div>
            <div className="text-lg font-semibold">Dashboard</div>
          </div>
          
          <Button onClick={logout} className="px-4 py-2 text-sm">Sign Out</Button>
        </header>

        {/* Welcome Section */}
        <section className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h1 className="text-xl font-medium mb-1">Welcome, {user?.name}!</h1>
          <p className="text-gray-600">Email: {user?.email}</p>
        </section>

        {/* Create Note Section */}
        <section className="mb-6">
          <h2 className="text-lg font-medium mb-3">Create Note</h2>
          <div className="bg-white border rounded-lg p-4">
            <input 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              placeholder="Title" 
              className="w-full p-2 border-b mb-3 focus:outline-none focus:border-blue-500" 
            />
            <textarea 
              value={body} 
              onChange={(e) => setBody(e.target.value)} 
              placeholder="Write something..." 
              className="w-full p-2 border rounded mb-3 h-28 focus:outline-none focus:border-blue-500" 
            />
            {err && <p className="text-red-500 text-sm mb-2">{err}</p>}
            <div className="flex justify-end">
              <Button onClick={createNote} disabled={loading} className="px-4 py-2">
                {loading ? "Creating..." : "Create Note"}
              </Button>
            </div>
          </div>
        </section>

        {/* Notes List Section */}
        <section>
          <h2 className="text-lg font-medium mb-3">Notes</h2>
          <div className="space-y-3">
            {notes.length === 0 ? (
              <p className="text-gray-500 text-center py-6 bg-gray-50 rounded-lg">No notes yet</p>
            ) : (
              notes.map(n => <NoteCard key={n._id} note={n} onDelete={deleteNote} />)
            )}
          </div>
        </section>
      </div>
    </div>
  );
}