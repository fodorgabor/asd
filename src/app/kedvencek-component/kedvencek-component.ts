import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { forkJoin, of } from 'rxjs';
import { Csapat } from '../models/csapat.model';
import { Esemeny } from '../models/esemeny.model';
import { CsapatService } from '../services/csapat.service';
import { EsemenyService } from '../services/esemeny-service';
import { KedvencService } from '../services/kedvenc';

@Component({
  imports: [NgFor, NgIf, RouterLink],
  selector: 'app-kedvencek-component',
  styleUrl: './kedvencek-component.css',
  templateUrl: './kedvencek-component.html',
})
export class KedvencekComponent implements OnInit {
  private readonly esemenyService = inject(EsemenyService);
  private readonly csapatService = inject(CsapatService);
  private readonly kedvencService = inject(KedvencService);

  @Input() kedvencEsemenyek?: Esemeny[];
  @Input() kedvencCsapatok?: Csapat[];

  @Output() eventEltavolitva = new EventEmitter<number>();
  @Output() csapatEltavolitva = new EventEmitter<number>();

  readonly betoltes = signal(true);
  readonly hiba = signal('');
  private readonly esemenyLista = signal<Esemeny[]>([]);
  private readonly csapatLista = signal<Csapat[]>([]);

  ngOnInit(): void {
    const esemenyek$ = this.kedvencEsemenyek === undefined
      ? this.esemenyService.getEsemenyek()
      : of([]);
    const csapatok$ = this.kedvencCsapatok === undefined
      ? this.csapatService.getCsapatok()
      : of([]);

    forkJoin({ esemenyek: esemenyek$, csapatok: csapatok$ }).subscribe({
      next: ({ esemenyek, csapatok }) => {
        this.esemenyLista.set(esemenyek);
        this.csapatLista.set(csapatok);
        this.betoltes.set(false);
      },
      error: () => {
        this.hiba.set('A kedvencek betöltése nem sikerült. Kérjük, próbáld újra később.');
        this.betoltes.set(false);
      }
    });
  }

  megjelenitettEsemenyek(): Esemeny[] {
    return this.kedvencEsemenyek
      ?? this.esemenyLista().filter(esemeny => this.kedvencService.kedvenc(esemeny.id));
  }

  megjelenitettCsapatok(): Csapat[] {
    return this.kedvencCsapatok
      ?? this.csapatLista().filter(csapat => this.kedvencService.csapatKedvenc(csapat.id));
  }

  eltavolitEsemenyt(id: number): void {
    this.kedvencService.valt(id);
    this.eventEltavolitva.emit(id);
  }

  eltavolitCsapatot(id: number): void {
    this.kedvencService.csapatValt(id);
    this.csapatEltavolitva.emit(id);
  }
}
