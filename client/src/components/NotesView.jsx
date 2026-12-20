import React, { useState, useEffect, useRef } from 'react';
import { notesAPI } from '../services/api';
import {
  Plus,
  Search,
  Image as ImageIcon,
  Trash2,
  Bold,
  Italic,
  List,
  FileText,
} from 'lucide-react';

export default function NotesView() {
  const [notes, setNotes] = useState([]);
  const [activeNote, setActiveNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');

  const editorRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const data = await notesAPI.getAll();
      setNotes(data);
      if (data.length > 0) {
        selectNote(data[0]);
      } else {
        setActiveNote(null);
        setTitle('');
        setSubject('');
        if (editorRef.current) editorRef.current.innerHTML = '';
      }
    } catch (err) {
      console.error('Failed to load notes', err);
    }
  };

  const selectNote = (note) => {
    setActiveNote(note);
    setTitle(note.title || '');
    setSubject(note.subject || '');
    if (editorRef.current) {
      editorRef.current.innerHTML = note.content || '';
    }
  };

  const handleNewNote = () => {
    const emptyNote = { _id: null, title: '', subject: '', content: '' };
    setActiveNote(emptyNote);
    setTitle('');
    setSubject('');
    if (editorRef.current) {
      editorRef.current.innerHTML = '';
    }
  };

  const handleSave = async () => {
    try {
      const htmlContent = editorRef.current ? editorRef.current.innerHTML : '';
      const noteData = {
        title: title.trim() || 'Untitled Note',
        subject: subject.trim() || 'General',
        content: htmlContent,
      };

      const noteId = activeNote?._id || activeNote?.id;
      if (noteId && !String(noteId).startsWith('note-')) {
        const updated = await notesAPI.update(noteId, noteData);
        setNotes(
          notes.map((n) =>
            (n._id || n.id) === (updated._id || updated.id) ? updated : n
          )
        );
        setActiveNote(updated);
      } else {
        const created = await notesAPI.create(noteData);
        setNotes([created, ...notes]);
        setActiveNote(created);
      }
      alert('Note saved to MongoDB!');
    } catch (err) {
      console.error('Failed to save note', err);
      alert('Error saving note. Check if backend has payload size limit set.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this note permanently?')) return;
    try {
      await notesAPI.delete(id);
      const remaining = notes.filter((n) => (n._id || n.id) !== id);
      setNotes(remaining);
      if (remaining.length > 0) {
        selectNote(remaining[0]);
      } else {
        setActiveNote(null);
        setTitle('');
        setSubject('');
        if (editorRef.current) editorRef.current.innerHTML = '';
      }
    } catch (err) {
      console.error('Failed to delete note', err);
    }
  };

  const handleLocalImageSelect = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Url = event.target.result;
        if (editorRef.current) {
          editorRef.current.focus();
          const imgHtml = `<div style="margin: 12px 0;"><img src="${base64Url}" alt="${file.name}" style="max-width: 100%; max-height: 420px; border-radius: 12px; border: 1px solid #E8E3F3; display: block;" /></div><p><br/></p>`;
          document.execCommand('insertHTML', false, imgHtml);
        }
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const handleFormat = (command) => {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(command, false, null);
  };

  const filteredNotes = notes.filter(
    (n) =>
      (n.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (n.subject || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex-1 p-6 lg:p-8 flex flex-col gap-6 bg-[#F8F7FC] min-h-[calc(100vh-3.5rem)] w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#160D2A] tracking-tight">
            Notes
          </h1>
          <p className="text-sm text-[#6B6580] mt-1">
            Capture ideas, organize your subjects, and keep your study notes in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={handleNewNote}
          className="bg-[#5B21D6] hover:bg-[#4C1BB8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 shadow-xs transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          <span>New note</span>
        </button>
      </div>

      {/* Main 2-Column Workspace */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[540px]">
        {/* Left Card: Your Notes */}
        <div className="lg:col-span-4 xl:col-span-3 bg-white rounded-3xl border border-[#E8E3F3] flex flex-col overflow-hidden">
          <div className="p-5 pb-4">
            <h2 className="text-lg font-bold text-[#160D2A] mb-3">
              Your notes
            </h2>
            <div className="relative">
              <Search
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B6580]"
                size={15}
              />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-[#F8F7FC] rounded-xl border border-[#E8E3F3] text-sm text-[#160D2A] placeholder:text-[#9A90B3] focus:outline-none focus:border-[#5B21D6] focus:bg-white transition"
              />
            </div>
          </div>

          <div className="border-t border-[#EFE9FF] flex-1 overflow-y-auto p-3 flex flex-col">
            {filteredNotes.length > 0 ? (
              <div className="space-y-1.5">
                {filteredNotes.map((note) => {
                  const noteId = note._id || note.id;
                  const activeId = activeNote?._id || activeNote?.id;
                  const isActive = activeId === noteId;
                  return (
                    <div
                      key={noteId}
                      onClick={() => selectNote(note)}
                      className={`p-3.5 rounded-2xl cursor-pointer transition border flex items-center justify-between gap-2 group ${
                        isActive
                          ? 'bg-[#EFE9FF] border-[#D8CCFA]'
                          : 'bg-white border-transparent hover:bg-[#F8F7FC]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <h3 className="text-sm font-bold text-[#160D2A] truncate">
                          {note.title || 'Untitled Note'}
                        </h3>
                        <p className="text-xs text-[#6B6580] mt-0.5 truncate">
                          {note.subject || 'General'}
                        </p>
                      </div>
                      {noteId && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(noteId);
                          }}
                          className="opacity-0 group-hover:opacity-100 p-1.5 text-[#9A90B3] hover:text-red-600 rounded-lg transition cursor-pointer"
                          title="Delete Note"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-12">
                <div className="w-11 h-11 rounded-xl bg-[#EFE9FF] text-[#5B21D6] flex items-center justify-center mb-3.5">
                  <FileText className="w-5 h-5" strokeWidth={2} />
                </div>
                <p className="text-sm font-bold text-[#160D2A]">No notes yet</p>
                <p className="text-xs text-[#6B6580] mt-1 max-w-[190px] leading-relaxed">
                  Create a note to start collecting what you learn.
                </p>
                <button
                  type="button"
                  onClick={handleNewNote}
                  className="mt-4 px-4 py-2 rounded-xl bg-[#EFE9FF] hover:bg-[#E4DAFF] text-[#5B21D6] text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                  <span>Create a note</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Card: Editor */}
        <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-3xl border border-[#E8E3F3] flex flex-col overflow-hidden">
          {/* Editor Header */}
          <div className="px-6 py-4 border-b border-[#EFE9FF] flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-[#160D2A]">Editor</h2>
            <div className="flex items-center gap-2">
              {(activeNote?._id || activeNote?.id) && (
                <button
                  type="button"
                  onClick={() => handleDelete(activeNote._id || activeNote.id)}
                  title="Delete Note"
                  className="p-2 hover:bg-red-50 text-[#9A90B3] hover:text-red-600 rounded-xl transition cursor-pointer"
                >
                  <Trash2 size={16} />
                </button>
              )}
              <button
                type="button"
                onClick={handleSave}
                className="bg-[#5B21D6] hover:bg-[#4C1BB8] text-white text-sm font-semibold px-5 py-2 rounded-xl transition cursor-pointer"
              >
                Save
              </button>
            </div>
          </div>

          {/* Toolbar Row */}
          <div className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <input
              type="text"
              placeholder="Subject tag (e.g. Biology)"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-3.5 py-2 rounded-xl bg-[#F8F7FC] border border-[#E8E3F3] text-xs font-medium text-[#160D2A] placeholder:text-[#9A90B3] w-full sm:w-56 focus:outline-none focus:border-[#5B21D6] focus:bg-white transition"
            />

            <div className="flex items-center gap-1.5 flex-wrap">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleLocalImageSelect}
                accept="image/*"
                multiple
                className="hidden"
              />

              <button
                type="button"
                onClick={() => handleFormat('bold')}
                title="Bold"
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#EFE9FF]/70 hover:bg-[#EFE9FF] text-[#5B21D6] transition cursor-pointer"
              >
                <Bold size={14} strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={() => handleFormat('italic')}
                title="Italic"
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-[#EFE9FF]/70 hover:bg-[#EFE9FF] text-[#5B21D6] transition cursor-pointer"
              >
                <Italic size={14} strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={() => handleFormat('insertUnorderedList')}
                title="Bullet List"
                className="px-3 h-8 flex items-center gap-1.5 rounded-lg bg-[#EFE9FF]/70 hover:bg-[#EFE9FF] text-[#5B21D6] text-xs font-semibold transition cursor-pointer"
              >
                <List size={14} strokeWidth={2.2} />
                <span>List</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Insert Image from Computer"
                className="px-3 h-8 flex items-center gap-1.5 rounded-lg bg-[#EFE9FF]/70 hover:bg-[#EFE9FF] text-[#5B21D6] text-xs font-semibold transition cursor-pointer"
              >
                <ImageIcon size={14} strokeWidth={2.2} />
                <span>Image</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                title="Export PDF"
                className="px-3 h-8 flex items-center rounded-lg bg-[#EFE9FF]/70 hover:bg-[#EFE9FF] text-[#5B21D6] text-xs font-semibold transition cursor-pointer"
              >
                PDF
              </button>
            </div>
          </div>

          {/* Printable Note Canvas */}
          <div className="px-6 pb-6 flex-1 flex flex-col min-h-0">
            <div
              id="printable-note-area"
              className="flex-1 p-6 rounded-2xl border border-[#E8E3F3] bg-white flex flex-col overflow-y-auto"
            >
              <input
                type="text"
                placeholder="Note Title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-2xl sm:text-3xl font-bold text-[#160D2A] border-none outline-none mb-3 placeholder:text-[#6B6580]/70"
              />

              <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                data-placeholder="Start typing your notes here. Use Image above to insert photos from your computer."
                className="flex-1 w-full outline-none text-[#160D2A] leading-relaxed text-sm sm:text-base min-h-[320px] empty:before:content-[attr(data-placeholder)] empty:before:text-[#6B6580]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}