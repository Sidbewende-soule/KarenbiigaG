import { Injectable } from '@angular/core';

export interface Note {
  id: number;
  subject: string;
  content: string;
  important: boolean;
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  private storageKey = 'app_notes';

  constructor() {}

  private getStorage(): Note[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private saveStorage(notes: Note[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(notes));
  }

  getNotes(): Note[] {
    return this.getStorage();
  }

  addNote(note: Omit<Note, 'id'>) {
    const notes = this.getStorage();
    const newNote: Note = {
      id: new Date().getTime(), // id unique
      ...note,
      date: new Date().toISOString()
    };
    notes.push(newNote);
    this.saveStorage(notes);
  }

  updateNote(updatedNote: Note) {
    const notes = this.getStorage().map(n => n.id === updatedNote.id ? updatedNote : n);
    this.saveStorage(notes);
  }

  deleteNote(id: number) {
    const notes = this.getStorage().filter(n => n.id !== id);
    this.saveStorage(notes);
  }

  /** Tri : "subject" | "date" | "important" */
  getSortedNotes(criteria: 'subject' | 'date' | 'important'): Note[] {
    const notes = this.getStorage();
    return notes.sort((a, b) => {
      if(criteria === 'important') return (b.important ? 1 : 0) - (a.important ? 1 : 0);
      if(criteria === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime();
      return a.subject.localeCompare(b.subject);
    });
  }
}
