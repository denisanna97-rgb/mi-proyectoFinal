import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Receta {
    id: number;
    nombre: string;
    categoria: 'conocida' | 'nueva';
    imagen: string;
    tiempo: string;
    ingredientes: string[];
    preparacion: string[];
}

@Injectable({
    providedIn: 'root'
})
export class RecetasService {
    private apiUrl = environment.recetasUrl;

    constructor(private http: HttpClient) {}

    getRecetas(): Observable<Receta[]> {
        console.log('URL recetas:', this.apiUrl);
        return this.http.get<Receta[]>(this.apiUrl);
    }
}