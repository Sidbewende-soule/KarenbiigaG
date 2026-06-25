import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'planning',
    loadComponent: () => import('./planning/planning.page').then( m => m.PlanningPage)
  },
  {
  path: 'add-session',
  loadComponent: () => import('./add-session/add-session.page').then(m => m.AddSessionPage)
}
,
  {
    path: 'note',
    loadComponent: () => import('./note/note.page').then( m => m.NotePage)
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings.page').then( m => m.SettingsPage)
  },
  {
    path: 'welness',
    loadComponent: () => import('./welness/welness.page').then( m => m.WelnessPage)
  },
  {
    path: 'apropos-de',
    loadComponent: () => import('./apropos-de/apropos-de.page').then( m => m.AProposDEPage)
  },
  {
  path: 'vo-sessions',
  loadComponent: () => import('./vo-sessions/vo-sessions.page').then(m => m.VoSessionsPage)
  }

  ,
  {
    path: 'vos-notes',
    loadComponent: () => import('./vos-notes/vos-notes.page').then( m => m.VosNotesPage)
  },
  {
    path: 'resources',
    loadComponent: () => import('./resources/resources.page').then( m => m.ResourcesPage)
  }
];
