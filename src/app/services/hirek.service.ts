import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Hir } from '../models/hir.model';

@Injectable({ providedIn: 'root' })
export class HirekService {
  private readonly http = inject(HttpClient);

  getHirek(): Observable<Hir[]> {
    return this.http.get<Hir[]>('assets/hirek.json').pipe(
      map(hirek => [...hirek].sort(
        (elso, masodik) => Date.parse(masodik.datum) - Date.parse(elso.datum)
      ))
    );
  }
}
