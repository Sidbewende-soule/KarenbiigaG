import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private renderer: Renderer2;
  private currentTheme: string = 'light';

  constructor(rendererFactory: RendererFactory2) {
    this.renderer = rendererFactory.createRenderer(null, null);
    this.loadTheme();
  }

  setTheme(theme: string) {
    // Supprimer l'ancien thème du body
    this.renderer.removeClass(document.body, `theme-${this.currentTheme}`);
    if (this.currentTheme === 'dark') {
      this.renderer.removeClass(document.body, 'dark');
    }

    // Appliquer le nouveau thème
    this.currentTheme = theme;
    this.renderer.addClass(document.body, `theme-${theme}`);
    
    // Support spécifique pour le mode sombre d'Ionic
    if (theme === 'dark') {
      this.renderer.addClass(document.body, 'dark');
    }

    localStorage.setItem('user-theme', theme);
  }

  private loadTheme() {
    const savedTheme = localStorage.getItem('user-theme') || 'light';
    this.setTheme(savedTheme);
  }

  getCurrentTheme() {
    return this.currentTheme;
  }
}
