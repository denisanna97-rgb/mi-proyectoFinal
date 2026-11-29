import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonSpinner, IonText, IonButton, IonChip
} from '@ionic/angular';
import { RecetasService, Receta } from '../services/recetas.service';

@Component({
  selector: 'app-recetas',
  templateUrl: 'recetas.page.html',
  styleUrls: ['recetas.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonSpinner, IonText, IonButton, IonChip
  ],
})
export class RecetasPage implements OnInit {
  recetas: Receta[] = [];
  cargando = true;
  error = '';

  constructor(private recetasService: RecetasService) {}

  ngOnInit() {
    this.cargarRecetas();
  }

  cargarRecetas() {
    this.cargando = true;
    this.error = '';

    this.recetasService.getRecetas().subscribe({
      next: (data) => {
        this.recetas = data;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pueden cargar las recetas.Intenta de nuevo.';
        this.cargando = false;
      }
    });
  }
}