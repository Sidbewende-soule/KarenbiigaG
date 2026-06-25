import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle,
  IonItem, IonInput, IonLabel, IonButton, IonTextarea,
  IonDatetime, IonSegment, IonSegmentButton, IonBackButton,
  IonButtons, IonIcon, IonCard, IonCardContent, IonToggle, IonList, IonChip,
  IonModal, IonDatetimeButton, IonGrid, IonRow, IonCol
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { SessionService } from '../services/session.service';
import { LocalNotifications } from '@capacitor/local-notifications';
import { addIcons } from 'ionicons';
import { 
  saveOutline, 
  timeOutline, 
  calendarOutline, 
  bookOutline, 
  notificationsOutline, 
  chevronBackOutline,
  journalOutline,
  timerOutline,
  flashOutline,
  settingsOutline,
  funnelOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-add-session',
  templateUrl: './add-session.page.html',
  styleUrls: ['./add-session.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonTitle,
    IonItem, IonInput, IonLabel, IonButton, IonTextarea,
    IonDatetime, IonSegment, IonSegmentButton, IonBackButton,
    IonButtons, IonIcon, IonCard, IonCardContent, IonToggle, IonList, IonChip,
    IonModal, IonDatetimeButton, IonGrid, IonRow, IonCol,
    CommonModule, FormsModule
  ]
})
export class AddSessionPage implements OnInit {

  session = {
    subject: '',
    objective: '',
    duration: '25',
    date: new Date().toISOString(),
    notify: false
  };

  durationMode = 'pomodoro';

  constructor(
    private sessionService: SessionService,
    private router: Router
  ) {
    addIcons({ 
      saveOutline, 
      timeOutline, 
      calendarOutline, 
      bookOutline, 
      notificationsOutline, 
      chevronBackOutline,
      journalOutline,
      timerOutline,
      flashOutline,
      settingsOutline,
      funnelOutline
    });
  }

  ngOnInit() {}

  setPomodoro() {
    this.session.duration = '25';
  }

  setQuick(value: number) {
    this.session.duration = String(value);
  }

  async onNotifyToggle(event: any) {
    if (this.session.notify) {
      const permStatus = await LocalNotifications.checkPermissions();
      if (permStatus.display !== 'granted') {
        const request = await LocalNotifications.requestPermissions();
        if (request.display !== 'granted') {
          this.session.notify = false;
          alert("L'autorisation de notification a été refusée. Vous devez l'activer dans les paramètres de votre téléphone pour recevoir des rappels.");
        }
      }
    }
  }

  saveSession() {
    if (!this.session.subject) {
      alert("Veuillez saisir une matière !");
      return;
    }
    
    this.sessionService.addSession(this.session);

    this.session = {
      subject: '',
      objective: '',
      duration: '25',
      date: new Date().toISOString(),
      notify: false
    };

    this.router.navigate(['/vo-sessions']);
  }

  goToHistory() {
    this.router.navigate(['/vo-sessions']);
  }
}