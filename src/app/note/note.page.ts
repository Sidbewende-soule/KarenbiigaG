import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonItem, IonInput, IonLabel, IonButton, IonTextarea, IonToggle, IonBackButton,
  IonButtons, IonIcon, IonCard, IonCardContent, IonList, IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { NoteService } from '../services/note.service';
import { addIcons } from 'ionicons';
import { 
  saveOutline, 
  listOutline, 
  chevronBackOutline, 
  alertCircleOutline,
  bookmarkOutline,
  createOutline,
  alertCircle
} from 'ionicons/icons';

@Component({
  selector: 'app-note',
  templateUrl: './note.page.html',
  styleUrls: ['./note.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonItem, IonInput, IonLabel, IonButton, IonTextarea, IonToggle, IonBackButton,
    IonButtons, IonIcon, IonCard, IonCardContent, IonList, IonGrid, IonRow, IonCol,
    CommonModule, FormsModule
  ]
})
export class NotePage implements OnInit {

  note = {
    subject: '',
    content: '',
    important: false,
    date: new Date().toISOString()
  };

  constructor(
    private noteService: NoteService,
    private router: Router
  ) {
    addIcons({ 
      saveOutline, 
      listOutline, 
      chevronBackOutline, 
      alertCircleOutline,
      bookmarkOutline,
      createOutline,
      alertCircle
    });
  }

  ngOnInit() {}

  saveNote() {
    if(!this.note.subject || !this.note.content){
      alert("Veuillez remplir la matière et le contenu !");
      return;
    }

    this.note.date = new Date().toISOString();
    this.noteService.addNote(this.note);

    this.note = { subject: '', content: '', important: false, date: new Date().toISOString() };
    this.router.navigate(['/vos-notes']);
  }

  goToVosNotes() {
    this.router.navigate(['/vos-notes']);
  }
}
