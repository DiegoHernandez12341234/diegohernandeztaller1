import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonImg, IonItem, IonLabel, IonInput,
  IonButton, IonText
} from '@ionic/angular';

import { TrianguloEscaleno } from '../figuras'

@Component({
  selector: 'app-triangulo',
  standalone: true,
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [
    CommonModule, FormsModule, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonImg,
    IonItem, IonLabel, IonInput, IonButton, IonText
  ]
})
export class TrianguloComponent {
  txtLadoA: string = ""
  txtLadoB: string = ""
  txtLadoC: string = ""
  perimetro: number = 0
  triangulo = new TrianguloEscaleno('triangulo', 0, 0, 0)
  mostrarResultado = false

  calcular(): void {
    this.mostrarResultado = false;
    const ladoA = parseFloat(this.txtLadoA)
    const ladoB = parseFloat(this.txtLadoB)
    const ladoC = parseFloat(this.txtLadoC)

    if (isNaN(ladoA) || ladoA <= 0 ||
      isNaN(ladoB) || ladoB <= 0 ||
      isNaN(ladoC) || ladoC <= 0
    ) {
      return;
    }

    this.triangulo.ladoA  = ladoA
    this.triangulo.ladoB  = ladoB
    this.triangulo.ladoC  = ladoC
    this.perimetro        = this.triangulo.calcularPerimetro()

    this.mostrarResultado = true;
  }
}
