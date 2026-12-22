import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonSelect,
  IonSelectOption } from '@ionic/angular';

import { CirculoComponent } from '../figuras-geometricas/circulo/circulo.component';
import { TrianguloComponent } from '../figuras-geometricas/triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonSelect,
    IonSelectOption, CirculoComponent, TrianguloComponent
  ]
})
export class HomePage {
  figuraSeleccionada = '';
}
