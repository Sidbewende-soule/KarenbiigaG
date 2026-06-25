import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonIcon, 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardContent, 
  IonToolbar, 
  IonList, 
  IonBackButton, 
  IonButtons,
  IonGrid,
  IonRow,
  IonCol
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { 
  alarmOutline, 
  bookOutline, 
  eyeOutline, 
  cafeOutline, 
  peopleOutline, 
  sparklesOutline,
  chevronBackOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-welness',
  templateUrl: './welness.page.html',
  styleUrls: ['./welness.page.scss'],
  standalone: true,
  imports: [
    IonContent, 
    IonHeader, 
    IonTitle, 
    IonCardHeader, 
    IonCard, 
    IonToolbar, 
    IonIcon, 
    IonList, 
    IonCardContent, 
    IonCardTitle, 
    IonBackButton, 
    IonButtons,
    IonGrid,
    IonRow,
    IonCol,
    CommonModule, 
    FormsModule
  ]
})
export class WelnessPage implements OnInit {
  
  dailyQuote: string = "";
  author: string = "";

  quotes = [
    { text: "Le succès est la somme de petits efforts répétés jour après jour.", author: "Robert Collier" },
    { text: "L'éducation est l'arme la plus puissante pour changer le monde.", author: "Nelson Mandela" },
    { text: "Croyez en vous-même et en tout ce que vous êtes.", author: "Christian D. Larson" },
    { text: "Le meilleur moyen de prédire l'avenir est de le créer.", author: "Peter Drucker" },
    { text: "Il n'y a pas de secret pour réussir. C'est le résultat de la préparation et du travail acharné.", author: "Colin Powell" }
  ];

  constructor() {
    addIcons({ 
      alarmOutline, 
      bookOutline, 
      eyeOutline, 
      cafeOutline, 
      peopleOutline, 
      sparklesOutline,
      chevronBackOutline
    });
  }

  ngOnInit() {
    const randomIndex = Math.floor(Math.random() * this.quotes.length);
    this.dailyQuote = this.quotes[randomIndex].text;
    this.author = this.quotes[randomIndex].author;
  }
}
