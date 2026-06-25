import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { SplashScreen } from '@capacitor/splash-screen';
import { CommonModule } from '@angular/common';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [
    IonApp,
    IonRouterOutlet,
    CommonModule
  ],
})
export class AppComponent {

  constructor(private themeService: ThemeService) {
    this.initializeApp();
  }

  async initializeApp() {
    // Affiche immédiatement le splash natif
    await SplashScreen.show({
      autoHide: false
    });

    // Cache le splash après 2,5 secondes
    setTimeout(async () => {
      await SplashScreen.hide();
    }, 2500);
  }
}
