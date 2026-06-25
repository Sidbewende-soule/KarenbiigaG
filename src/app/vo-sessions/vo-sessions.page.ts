import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonItem, IonButton, IonInput, IonTextarea, IonBackButton,
  IonButtons, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, 
  IonCardTitle, IonCardContent, IonChip
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { SessionService, Session } from '../services/session.service';
import { addIcons } from 'ionicons';
import { 
  chevronBackOutline, 
  funnelOutline, 
  timerOutline, 
  createOutline, 
  trashOutline, 
  calendarOutline,
  addOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-vo-sessions',
  templateUrl: './vo-sessions.page.html',
  styleUrls: ['./vo-sessions.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonItem, IonButton, IonInput, IonTextarea, IonBackButton,
    IonButtons, IonIcon, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, 
    IonCardTitle, IonCardContent, IonChip,
    RouterLink,
    CommonModule, FormsModule
  ]
})
export class VoSessionsPage implements OnInit {
  sessions: Session[] = [];
  editSessionId: number | null = null;
  editSubject = '';
  editObjective = '';
  editDuration = '';
  editDate = '';
  sortCriteria: 'subject' | 'date' | 'duration' = 'date';

  constructor(private sessionService: SessionService) {
    addIcons({ 
      chevronBackOutline, 
      funnelOutline, 
      timerOutline, 
      createOutline, 
      trashOutline, 
      calendarOutline,
      addOutline
    });
  }

  ngOnInit() {
    this.loadSessions();
  }

  loadSessions() {
    this.sessions = this.sessionService.getSessions();
    this.sortSessions();
  }

  sortSessions() {
    if (this.sortCriteria === 'subject') {
      this.sessions.sort((a, b) => a.subject.localeCompare(b.subject));
    } else if (this.sortCriteria === 'date') {
      this.sessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    } else if (this.sortCriteria === 'duration') {
      this.sessions.sort((a, b) => Number(b.duration) - Number(a.duration));
    }
  }

  changeSort(criteria: 'subject' | 'date' | 'duration') {
    this.sortCriteria = criteria;
    this.sortSessions();
  }

  deleteSession(id: number) {
    if (confirm('Supprimer cette session ?')) {
      this.sessionService.deleteSession(id);
      this.loadSessions();
    }
  }

  startEdit(session: Session) {
    this.editSessionId = session.id;
    this.editSubject = session.subject;
    this.editObjective = session.objective;
    this.editDuration = session.duration;
    this.editDate = session.date;
  }

  saveEdit(session: Session) {
    const updated = {
      ...session,
      subject: this.editSubject,
      objective: this.editObjective,
      duration: this.editDuration,
      date: this.editDate
    };
    this.sessionService.updateSession(updated);
    this.editSessionId = null;
    this.loadSessions();
  }
}