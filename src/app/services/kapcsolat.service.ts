import { Injectable } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';
import { Uzenet } from '../models/uzenet.model';

@Injectable({ providedIn: 'root' })
export class KapcsolatService {
  private readonly elkuldottUzenetek: Uzenet[] = [];

  kuldes(uzenet: Uzenet): Observable<boolean> {
    return of(true).pipe(
      delay(400),
      tap(() => this.elkuldottUzenetek.push({ ...uzenet }))
    );
  }
}
