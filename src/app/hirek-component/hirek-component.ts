import { Component, OnInit, inject, signal } from '@angular/core';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { Hir } from '../models/hir.model';
import { HirekService } from '../services/hirek.service';

@Component({
  imports: [DatePipe, NgFor, NgIf],
  selector: 'app-hirek-component',
  styleUrl: './hirek-component.css',
  templateUrl: './hirek-component.html',
})
export class HirekComponent implements OnInit {
  private readonly hirekService = inject(HirekService);

  readonly hirek = signal<Hir[]>([]);
  readonly betoltes = signal(true);
  readonly hiba = signal('');

  ngOnInit(): void {
    this.hirekService.getHirek().subscribe({
      next: hirek => {
        this.hirek.set(hirek);
        this.betoltes.set(false);
      },
      error: () => {
        this.hiba.set('A hírek betöltése nem sikerült. Kérjük, próbáld újra később.');
        this.betoltes.set(false);
      }
    });
  }

  kepHiba(event: Event): void {
    (event.target as HTMLImageElement).hidden = true;
  }
}
