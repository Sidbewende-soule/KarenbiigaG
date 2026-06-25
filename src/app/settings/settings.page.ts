import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, 
  IonLabel, IonSelect, IonSelectOption, IonIcon, IonButtons, IonBackButton,
  IonToggle, IonGrid, IonRow, IonCol, IonCard, IonCardContent
} from '@ionic/angular/standalone';
import { ThemeService } from '../services/theme.service';
import { addIcons } from 'ionicons';
import { 
  colorPaletteOutline, 
  moonOutline, 
  notificationsOutline, 
  languageOutline, 
  lockClosedOutline, 
  chevronBackOutline,
  sunnyOutline,
  leafOutline,
  waterOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonList, IonItem, 
    IonLabel, IonSelect, IonSelectOption, IonIcon, IonButtons, IonBackButton,
    IonToggle, IonGrid, IonRow, IonCol, IonCard, IonCardContent,
    CommonModule, FormsModule
  ]
})
export class SettingsPage implements OnInit {
  currentTheme: string;
  notifications: boolean = true;

  themes = [
    { name: 'Clair', value: 'light', icon: 'sunny-outline' },
    { name: 'Sombre', value: 'dark', icon: 'moon-outline' },
    { name: 'Nature', value: 'nature', icon: 'leaf-outline' },
    { name: 'Océan', value: 'ocean', icon: 'water-outline' },
    { name: 'Sunset', value: 'sunset', icon: 'color-palette-outline' }
  ];

  constructor(private themeService: ThemeService) {
    addIcons({ 
      colorPaletteOutline, 
      moonOutline, 
      notificationsOutline, 
      languageOutline, 
      lockClosedOutline, 
      chevronBackOutline,
      sunnyOutline,
      leafOutline,
      waterOutline
    });
    this.currentTheme = this.themeService.getCurrentTheme();
  }

  ngOnInit() {}

  changeTheme(event: any) {
    const theme = event.detail.value;
    this.themeService.setTheme(theme);
    this.currentTheme = theme;
  }
}
