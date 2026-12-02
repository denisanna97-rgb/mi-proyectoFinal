import { Component, OnInit, Signal, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonChip, IonText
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
    IonText, IonChip
  ],
})
export class RecetasPage implements OnInit {
  recetas = signal<Receta[]>([]);
  error = signal('');

  constructor(private recetasService: RecetasService) {}

  ngOnInit() {
    this.recetasService.getRecetas().subscribe({
      next: (data) => {
        this.recetas.set(data);
      },
      error: () => {
        this.error.set('No se pueden cargar las recetas');
      }
    });
  }
}