import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, map, tap } from 'rxjs';
import { Esemeny } from '../models/esemeny.model';

@Injectable({ providedIn: 'root' })
export class EsemenyService {
  private http = inject(HttpClient);
  private esemenyek: Esemeny[] | null = null;   

  getEsemenyek(): Observable<Esemeny[]> {
    if (this.esemenyek) {
      return of(this.esemenyek);
    }
    return this.http.get<Esemeny[]>('assets/esemenyek.json').pipe(
      tap(lista => this.esemenyek = lista)
    );
  }

  getEsemeny(id: number): Observable<Esemeny | undefined> {
    return this.getEsemenyek().pipe(map(lista => lista.find(e => e.id === id)));
  }

  mentes(esemeny: Esemeny): Observable<Esemeny> {
    return this.getEsemenyek().pipe(
      map(lista => {
        if (esemeny.id === 0) {
          esemeny.id = lista.length ? Math.max(...lista.map(e => e.id)) + 1 : 1;
          lista.push(esemeny);
        } else {
          const index = lista.findIndex(e => e.id === esemeny.id);
          if (index >= 0) lista[index] = esemeny;
        }
        return esemeny;
      })
    );
  }

  torles(id: number): Observable<void> {
    return this.getEsemenyek().pipe(
      map(lista => {
        this.esemenyek = lista.filter(e => e.id !== id);
      })
    );
  }
}