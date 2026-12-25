import React, { useState } from 'react';
import NotesListScreen from './components/NotesListScreen';
import NoteDetailScreen from './components/NoteDetailScreen';
import NoteFormScreen from './components/NoteFormScreen';

export default function App() {
  const [selectedNote, setSelectedNote] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Ghi chú 1',
      content: 'Nội dung ghi chú thứ nhất'
    },
    {
      id: 2,
      title: 'Ghi chú 2',
      content: 'Nội dung ghi chú thứ hai'
    }
  ]);

  const addNote = (note) => {
    setNotes(prev => [...prev, note]);
    setIsAdding(false);
  };

  const editNote = (note) => {
    setNotes(prev =>
      prev.map(item =>
        item.id === selectedNote.id
          ? { ...item, ...note, id: item.id }
          : item
      )
    );

    setSelectedNote({
      ...selectedNote,
      ...note,
      id: selectedNote.id
    });

    setIsEditing(false);
  };

  // Chức năng xóa ghi chú
  const deleteNote = () => {
    setNotes(prev =>
      prev.filter(item => item.id !== selectedNote.id)
    );
    setSelectedNote(null);
  };

  if (isEditing) {
    return (
      <NoteFormScreen
        note={selectedNote}
        onSave={editNote}
        onBack={() => setIsEditing(false)}
      />
    );
  }

  if (isAdding) {
    return (
      <NoteFormScreen
        onSave={addNote}
        onBack={() => setIsAdding(false)}
      />
    );
  }

  if (selectedNote) {
    return (
      <NoteDetailScreen
        note={selectedNote}
        onBack={() => setSelectedNote(null)}
        onEdit={() => setIsEditing(true)}
        onDelete={deleteNote}
      />
    );
  }

  return (
    <NotesListScreen
      notes={notes}
      onSelect={setSelectedNote}
      onAdd={() => setIsAdding(true)}
    />
  );
}