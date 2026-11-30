import { Component, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalController } from '@ionic/angular';
import { DetalleRecetaComponent } from '../components/detalle-receta/detalle-receta.component';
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

  constructor(
    private recetasService: RecetasService,
    private modalCtrl: ModalController
  ) {}

  ngOnInit() {
    this.cargarRecetas();
  }

  cargarRecetas() {
    console.log('Iniciando carga de recetas');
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

  async verDetalle(receta: Receta) {
    const modal = await this.modalCtrl.create({
      component: DetalleRecetaComponent,
      componentProps: { receta }
    });
    await modal.present();
  }
}