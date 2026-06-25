import { Component, OnInit } from '@angular/core';
import { 
  IonButtons, 
  IonContent, 
  IonButton, 
  IonTitle, 
  IonToolbar, 
  IonHeader, 
  IonGrid, 
  IonRow, 
  IonCol, 
  IonCard, 
  IonIcon,
  IonText,
  IonBadge
} from '@ionic/angular/standalone'; 
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  timeOutline, 
  bookOutline, 
  bulbOutline, 
  settingsOutline, 
  informationCircleOutline, 
  calendarOutline,
  journalOutline,
  statsChartOutline
} from 'ionicons/icons';
import { SessionService } from '../services/session.service';
import { NoteService } from '../services/note.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ 
    IonButtons, 
    IonContent, 
    IonButton, 
    IonTitle, 
    IonToolbar, 
    IonHeader, 
    IonGrid, 
    IonRow, 
    IonCol, 
    IonCard, 
    IonIcon,
    IonText,
    IonBadge,
    RouterLink,
    CommonModule
  ], 
  standalone: true, 
})
export class HomePage implements OnInit {
  sessionCount: number = 0;
  noteCount: number = 0;

  constructor(
    private router: Router,
    private sessionService: SessionService,
    private noteService: NoteService
  ) {
    addIcons({ 
      timeOutline, 
      bookOutline, 
      bulbOutline, 
      settingsOutline, 
      informationCircleOutline, 
      calendarOutline,
      journalOutline,
      statsChartOutline
    });
  }

  ngOnInit() {
    this.refreshData();
  }

  ionViewWillEnter() {
    this.refreshData();
  }

  refreshData() {
    this.sessionCount = this.sessionService.getSessions().length;
    this.noteCount = this.noteService.getNotes().length;
  }

  goToWelness() {
    this.router.navigate(['/welness']); // Redirection vers la page welness
  }

  goToAddSession() {
    this.router.navigate(['/add-session']);
  }
  
}

