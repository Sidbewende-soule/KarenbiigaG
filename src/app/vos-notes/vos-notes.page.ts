import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonButton, IonTextarea, IonBackButton,
  IonButtons, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, 
  IonCardTitle, IonCardContent, IonChip
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { NoteService, Note } from '../services/note.service';
import { Share } from '@capacitor/share';
import { jsPDF } from 'jspdf';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { addIcons } from 'ionicons';
import { 
  chevronBackOutline, 
  filterOutline, 
  alertCircle, 
  saveOutline, 
  createOutline, 
  shareSocialOutline, 
  documentTextOutline, 
  trashOutline,
  documentOutline,
  addOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-vos-notes',
  templateUrl: './vos-notes.page.html',
  styleUrls: ['./vos-notes.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonButton, IonTextarea, IonBackButton,
    IonButtons, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, 
    IonCardTitle, IonCardContent, IonChip,
    RouterLink,
    CommonModule, FormsModule
  ]
})
export class VosNotesPage implements OnInit {
  notes: Note[] = [];
  editNoteId: number | null = null;
  editContent = '';
  sortCriteria: 'subject' | 'date' | 'important' = 'date';
  selectedNoteId: number | null = null;

  constructor(private noteService: NoteService) {
    addIcons({ 
      chevronBackOutline, 
      filterOutline, 
      alertCircle, 
      saveOutline, 
      createOutline, 
      shareSocialOutline, 
      documentTextOutline, 
      trashOutline,
      documentOutline,
      addOutline
    });
  }

  ngOnInit() {
    this.loadNotes();
  }

  loadNotes() {
    this.notes = this.noteService.getSortedNotes(this.sortCriteria);
  }

  deleteNote(id: number) {
    if (confirm('Supprimer cette note ?')) {
      this.noteService.deleteNote(id);
      this.loadNotes();
      if (this.selectedNoteId === id) this.selectedNoteId = null;
    }
  }

  startEdit(note: Note) {
    this.editNoteId = note.id;
    this.editContent = note.content;
    this.selectedNoteId = note.id;
  }

  saveEdit(note: Note) {
    note.content = this.editContent;
    this.noteService.updateNote(note);
    this.editNoteId = null;
    this.loadNotes();
  }

  toggleImportant(note: Note) {
    note.important = !note.important;
    this.noteService.updateNote(note);
    this.loadNotes();
  }

  changeSort(criteria: 'subject' | 'date' | 'important') {
    this.sortCriteria = criteria;
    this.loadNotes();
  }

  selectNote(note: Note) {
    this.selectedNoteId = (this.selectedNoteId === note.id) ? null : note.id;
  }

  async shareNote(note: Note) {
    try {
      await Share.share({
        title: `Note: ${note.subject}`,
        text: note.content,
        dialogTitle: `Partager la note "${note.subject}"`,
      });
    } catch (err) {
      console.error('Erreur partage note :', err);
    }
  }

  generatePDF() {
    const doc = new jsPDF();
    let y = 10;
    doc.setFontSize(16);
    doc.text('Mes Notes', 105, y, { align: 'center' });
    y += 10;
    this.notes.forEach((note) => {
      doc.setFontSize(12);
      doc.text(`Matière : ${note.subject}`, 10, y);
      y += 7;
      doc.text(`Note : ${note.content}`, 10, y);
      y += 7;
      if (note.important) {
        doc.setTextColor(255, 0, 0);
        doc.text('IMPORTANT', 10, y);
        doc.setTextColor(0, 0, 0);
        y += 7;
      }
      y += 5;
    });
    doc.save('mes-notes.pdf');
  }

  async exportNotePDF(note: Note) {
    try {
      const doc = new jsPDF();
      let y = 10;
      doc.setFontSize(16);
      doc.text(`Note - ${note.subject}`, 105, y, { align: 'center' });
      y += 10;
      doc.setFontSize(12);
      doc.text(`Matière : ${note.subject}`, 10, y);
      y += 7;
      doc.text(note.content, 10, y);
      y += 7;
      if (note.important) {
        doc.setTextColor(255, 0, 0);
        doc.text('IMPORTANT', 10, y);
        doc.setTextColor(0, 0, 0);
        y += 7;
      }
      const pdfBase64 = doc.output('datauristring').split(',')[1];
      const fileName = `note-${note.id}.pdf`;
      await Filesystem.writeFile({
        path: fileName,
        data: pdfBase64,
        directory: Directory.Documents
      });
      const fileUri = await Filesystem.getUri({
        path: fileName,
        directory: Directory.Documents
      });
      await Share.share({
        title: `Exporter ${note.subject}`,
        text: `Voici ta note "${note.subject}"`,
        url: fileUri.uri,
        dialogTitle: 'Partager le PDF'
      });
    } catch (error) {
      console.error('Erreur export PDF :', error);
      alert('Impossible de générer le PDF sur cet appareil.');
    }
  }
}
