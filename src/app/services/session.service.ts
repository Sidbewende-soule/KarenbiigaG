import { Injectable } from '@angular/core';
import { LocalNotifications } from '@capacitor/local-notifications';

export interface Session {
  id: number;
  subject: string;
  objective: string;
  duration: string;
  date: string;
  notify?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class SessionService {

  private storageKey = 'study_sessions';
  private nextId = 1;

  constructor() {
    const sessions = this.getSessions();
    if (sessions.length > 0) {
      this.nextId = Math.max(...sessions.map(s => s.id)) + 1;
    }
  }

  /** Récupère toutes les sessions */
  getSessions(): Session[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) as Session[] : [];
  }

  /** Ajoute une nouvelle session */
  async addSession(session: Omit<Session, 'id'>) {
    const sessions = this.getSessions();
    const newSession: Session = { id: this.nextId++, ...session };
    sessions.push(newSession);
    localStorage.setItem(this.storageKey, JSON.stringify(sessions));

    if (newSession.notify) {
      await this.scheduleNotification(newSession);
    }
  }

  /** Supprime une session par id */
  async deleteSession(id: number) {
    let sessions = this.getSessions();
    sessions = sessions.filter(s => s.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(sessions));

    await LocalNotifications.cancel({ notifications: [{ id }] });
  }

  /** Met à jour une session */
  async updateSession(updated: Session) {
    const sessions = this.getSessions();

    // Vérifie doublon sur le nom pour une autre session
    const duplicate = sessions.find(s => s.id !== updated.id && s.subject === updated.subject);
    if (duplicate) {
      alert('Une session avec ce nom existe déjà !');
      return;
    }

    const index = sessions.findIndex(s => s.id === updated.id);
    if (index !== -1) {
      sessions[index] = { ...updated };
      localStorage.setItem(this.storageKey, JSON.stringify(sessions));

      await LocalNotifications.cancel({ notifications: [{ id: updated.id }] });
      if (updated.notify) {
        await this.scheduleNotification(updated);
      }
    }
  }

  private async scheduleNotification(session: Session) {
    const sessionDate = new Date(session.date);
    
    // Ne pas programmer si la date est déjà passée
    if (sessionDate.getTime() <= new Date().getTime()) return;

    await LocalNotifications.schedule({
      notifications: [
        {
          title: `C'est l'heure : ${session.subject} !`,
          body: `Objectif : ${session.objective} (${session.duration} min)`,
          id: session.id,
          schedule: { at: sessionDate },
        }
      ]
    });
  }
}