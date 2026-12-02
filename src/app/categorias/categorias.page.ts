import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonSegment, IonSegmentButton, IonLabel,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonChip, IonText, IonButton, IonSpinner, IonIcon, 
  ModalController
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { heart, heartOutline } from 'ionicons/icons';
import { RecetasService, Receta } from '../services/recetas.service';
import { FavoritosService } from '../services/favoritos.service';
import { DetalleRecetaComponent } from '../components/detalle-receta/detalle-receta.component';

@Component({
  selector: 'app-categorias',
  templateUrl: 'categorias.page.html',
  styleUrls: ['categorias.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonSegment, IonSegmentButton, IonLabel,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonChip, IonText, IonButton, IonSpinner, IonIcon
  ],
})
export class CategoriasPage implements OnInit {
  recetas = signal<Receta[]>([]);
  filtro = signal<'todas' | 'conocida' | 'nueva'>('todas');
  cargando = signal(true);
  error = signal('');

  filtradas = computed(() => {
    const f = this.filtro();
    const lista = this.recetas();
    if (f === 'todas') return lista;
    return lista.filter((receta) => receta.categoria === f);
  });

  constructor(
    private recetasService: RecetasService,
    private modalCtrl: ModalController,
    public favoritosService: FavoritosService
  ) {
    addIcons({ heart, heartOutline });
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

  cambiarFiltro(evento: Event) {
    const valor = (evento as CustomEvent<{ value: 'todas' | 'conocida' | 'nueva'}>).detail.value;
    this.filtro.set(valor);
  }

  agregarFavorito(id: number) {
    if (!this.favoritosService.esFavorito (id)) {
      this.favoritosService.toggle(id);
    }
  }

  async abrirDetalle(receta: Receta) {
    const modal = await this.modalCtrl.create({
      component: DetalleRecetaComponent,
      componentProps: { receta },
    });
    await modal.present();
  }
}