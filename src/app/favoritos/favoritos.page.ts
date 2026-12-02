import { Component, OnInit, computed, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonList, IonItem, IonLabel, IonThumbnail, IonButton,
  IonIcon, IonText, IonSpinner, 
  ModalController
} from '@ionic/angular';
import { addIcons } from "ionicons";
import { trashOutline, heart } from "ionicons/icons";
import { RecetasService, Receta } from "../services/recetas.service";
import { FavoritosService } from "../services/favoritos.service";
import { DetalleRecetaComponent } from "../components/detalle-receta/detalle-receta.component";

@Component({
  selector: 'app-favoritos',
  templateUrl: 'favoritos.page.html',
  styleUrls: ['favoritos.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonList, IonItem, IonLabel, IonThumbnail, IonButton,
    IonIcon, IonText, IonSpinner
  ],
})
export class FavoritosPage implements OnInit {
  recetas = signal<Receta[]>([]);
  cargando = signal(true);
  error = signal('');

  favoritas = computed(() => {
    const ids = this.favoritosService.favoritos();
    return this.recetas().filter((receta) => ids.includes(receta.id));
  });

  constructor(
    private recetasService: RecetasService,
    private modalCtrl: ModalController,
    public favoritosService: FavoritosService
  ) {
    addIcons({ trashOutline, heart});
  }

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

  quitar(id: number) {
    this.favoritosService.toggle(id);
  }

  async abrirDetalle(receta: Receta) {
    const modal = await this.modalCtrl.create({
      component: DetalleRecetaComponent,
      componentProps: { receta },
    });
    await modal.present();
  }
}