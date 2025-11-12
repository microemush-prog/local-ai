import React, { useState, useEffect, useRef } from 'react';
import { Note } from '../../types';
import { PlusIcon } from '../res/drawable/PlusIcon';
import { TrashIcon } from '../res/drawable/TrashIcon';

const initialNotes: Note[] = [
    { id: '1', title: 'Q3 Marketing Ideas', content: 'Brainstorm ideas for Q3 marketing campaign. Focus on social media engagement and influencer collaborations.', createdAt: Date.now() - 86400000 * 2, updatedAt: Date.now() - 86400000 },
    { id: '2', title: 'Shopping List', content: '- Milk\n- Bread\n- Eggs\n- Coffee beans', createdAt: Date.now() - 86400000, updatedAt: Date.now() },
    { id: '3', title: 'Plumber Callback', content: 'Reminder to call back the plumber about the leak under the sink. Quote was ~$250.', createdAt: Date.now(), updatedAt: Date.now() },
];

const NotesView: React.FC = () => {
    const [notes, setNotes] = useState<Note[]>(initialNotes);
    const [selectedNoteId, setSelectedNoteId] = useState<string | null>(initialNotes.length > 0 ? initialNotes[0].id : null);
    
    const selectedNote = notes.find(note => note.id === selectedNoteId);
    const titleInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (selectedNote) {
            titleInputRef.current?.focus();
        }
    }, [selectedNote]);

    const handleSelectNote = (id: string) => {
        setSelectedNoteId(id);
    };
    
    const handleNewNote = () => {
        const newNote: Note = {
            id: `note_${Date.now()}`,
            title: 'New Note',
            content: '',
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };
        setNotes([newNote, ...notes]);
        setSelectedNoteId(newNote.id);
    };

    const handleUpdateNote = (id: string, newTitle: string, newContent: string) => {
        setNotes(notes.map(note => note.id === id ? { ...note, title: newTitle, content: newContent, updatedAt: Date.now() } : note));
    };
    
    const handleDeleteNote = (id: string) => {
        const remainingNotes = notes.filter(note => note.id !== id);
        setNotes(remainingNotes);
        if (selectedNoteId === id) {
            setSelectedNoteId(remainingNotes.length > 0 ? remainingNotes[0].id : null);
        }
    };

    return (
        <div className="h-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4 md:p-6 overflow-hidden">
            <div className="flex flex-col bg-gray-800/50 rounded-lg overflow-hidden h-full">
                <div className="p-4 border-b border-gray-700/50 flex-shrink-0 flex items-center justify-between">
                     <h2 className="text-lg font-bold text-white">All Notes</h2>
                     <button onClick={handleNewNote} className="p-2 rounded-full hover:bg-gray-700">
                        <PlusIcon className="h-5 w-5" />
                     </button>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {notes.sort((a,b) => b.updatedAt - a.updatedAt).map(note => (
                        <div 
                            key={note.id}
                            onClick={() => handleSelectNote(note.id)}
                            className={`p-4 cursor-pointer border-l-2 relative transition-colors duration-200 group ${selectedNoteId === note.id ? 'bg-[rgb(var(--accent-color)/0.2)] border-[rgb(var(--accent-color))]' : 'border-transparent hover:bg-gray-700/50'}`}
                        >
                            <h3 className="font-semibold text-white truncate group-hover:text-[rgb(var(--accent-color))] transition-colors">{note.title || "Untitled Note"}</h3>
                            <p className="text-sm text-gray-400 truncate mt-1">{note.content.split('\n')[0] || 'No additional content'}</p>
                            <div className="flex justify-between items-center mt-2">
                                <p className="text-xs text-gray-500">{new Date(note.updatedAt).toLocaleDateString()}</p>
                                <button onClick={(e) => { e.stopPropagation(); handleDeleteNote(note.id); }} className="p-1 rounded-full opacity-0 group-hover:opacity-100 text-red-400 hover:bg-red-500/20 transition-opacity" title="Delete Note">
                                    <TrashIcon className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="md:col-span-2 lg:col-span-3 h-full bg-gray-800/50 rounded-lg flex flex-col overflow-hidden">
                {selectedNote ? (
                    <>
                        <div className="p-4 border-b border-gray-700/50 flex items-center justify-between gap-4">
                             <input 
                                ref={titleInputRef}
                                type="text" 
                                value={selectedNote.title}
                                onChange={(e) => handleUpdateNote(selectedNote.id, e.target.value, selectedNote.content)}
                                className="w-full bg-transparent text-xl font-bold text-white focus:outline-none"
                                placeholder="Note Title"
                             />
                             <button onClick={() => handleDeleteNote(selectedNote.id)} className="p-2 rounded-full hover:bg-gray-700" title="Delete Note">
                                <TrashIcon className="h-5 w-5 text-red-400" />
                             </button>
                        </div>
                        <textarea 
                            value={selectedNote.content}
                            onChange={(e) => handleUpdateNote(selectedNote.id, selectedNote.title, e.target.value)}
                            className="w-full h-full p-4 bg-transparent text-gray-300 focus:outline-none resize-none"
                            placeholder="Start writing..."
                        />
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-500">
                        <div className="text-center">
                            <p>Select a note to view or edit.</p>
                            <button onClick={handleNewNote} className="mt-4 px-4 py-2 text-sm font-semibold bg-[rgb(var(--accent-color))] rounded-lg hover:bg-[rgb(var(--accent-color)/0.9)]">Create New Note</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default NotesView;