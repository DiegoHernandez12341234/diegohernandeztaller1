import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonImg, IonItem, IonLabel, IonInput,
  IonButton, IonText
} from '@ionic/angular';

import { Circulo } from '../figuras'

@Component({
  selector: 'app-circulo',
  standalone: true,
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [
    CommonModule, FormsModule, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonImg,
    IonItem, IonLabel, IonInput, IonButton, IonText
  ]
})
export class CirculoComponent {
  txtRadio: string = ""
  perimetro: number = 0
  circulo = new Circulo('circulo', 0)
  mostrarResultado = false

  calcular(): void {
    this.mostrarResultado = false;
    const radio = parseFloat(this.txtRadio)

    if (isNaN(radio) || radio <= 0) {
      return;
    }

    this.circulo.radio    = radio
    this.perimetro        = this.circulo.calcularPerimetro()

    this.mostrarResultado = true;
  }
}
