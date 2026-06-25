import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader,IonCardTitle,IonCardContent,IonCardHeader,IonCard, IonTitle, IonToolbar,IonBackButton,IonButton, IonGrid, IonRow, IonCol} from '@ionic/angular/standalone';

@Component({
  selector: 'app-apropos-de',
  templateUrl: './apropos-de.page.html',
  styleUrls: ['./apropos-de.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,IonCardTitle,IonCardContent,IonCardHeader,IonCard,IonBackButton,IonButton, IonGrid, IonRow, IonCol]
})
export class AProposDEPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
