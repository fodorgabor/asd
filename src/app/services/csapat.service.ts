import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { Csapat } from '../models/csapat.model';

@Injectable({ providedIn: 'root' })
export class CsapatService {
  private readonly http = inject(HttpClient);
  private csapatok: Csapat[] | null = null;

  getCsapatok(): Observable<Csapat[]> {
    if (this.csapatok) {
      return of(this.csapatok);
    }

    return this.http.get<Csapat[]>('assets/csapatok.json').pipe(
      tap(csapatok => this.csapatok = csapatok)
    );
  }
}
