import { Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class FavoritosService {
    private readonly storageKey = 'favoritos';
    favoritos = signal<number[]>(this.leer());

    private leer(): number[]{
        try{
            const raw = localStorage.getItem(this.storageKey);
            if (!raw) return [];
            const data = JSON.parse(raw);
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    }

    private guardar(ids: number[]) {
        localStorage.setItem(this.storageKey, JSON.stringify(ids));
        this.favoritos.set(ids);
    }

    esFavorito(id: number): boolean {
        return this.favoritos().includes(id);
    }

    toggle(id: number): void {
        const actual = this.favoritos();
        if (actual.includes(id)) {
            this.guardar(actual.filter((favId) => favId !== id));
        } else {
            this.guardar([...actual, id]);
        }
    }
}