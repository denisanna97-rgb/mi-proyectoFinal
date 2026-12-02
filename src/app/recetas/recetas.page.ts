import { Component, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonChip, IonText, IonButton, ModalController, IonSpinner
} from '@ionic/angular';
import { RecetasService, Receta } from '../services/recetas.service';
import { DetalleRecetaComponent } from '../components/detalle-receta/detalle-receta.component';

@Component({
  selector: 'app-recetas',
  templateUrl: 'recetas.page.html',
  styleUrls: ['recetas.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonText, IonChip, IonButton, IonSpinner
  ],
})
export class RecetasPage implements OnInit {
  recetas = signal<Receta[]>([]);
  error = signal('');
  cargando = signal(true);

  constructor(
    private recetasService: RecetasService,
    private modalCtrl: ModalController
  ) {}

  ngOnInit() {
    this.recetasService.getRecetas().subscribe({
      next: (data) => {
        this.recetas.set(data);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pueden cargar las recetas');
        this.cargando.set(false);
      }
    });
  }

  async abrirDetalle(receta: Receta) {
    const modal = await this.modalCtrl.create({
      component: DetalleRecetaComponent,
      componentProps: { receta }
    });
    await modal.present();
  }
}