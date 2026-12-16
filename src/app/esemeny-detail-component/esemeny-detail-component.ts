import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NgIf } from '@angular/common';
import { Esemeny } from '../models/esemeny.model';
import { EsemenyService } from '../services/esemeny-service';

@Component({
  selector: 'app-esemeny-detail-component',
  imports: [NgIf, RouterLink],
  templateUrl: './esemeny-detail-component.html',
  styleUrl: './esemeny-detail-component.css'
})
export class EsemenyDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private esemenyService = inject(EsemenyService);

  esemeny = signal<Esemeny | undefined>(undefined);
  betoltes = signal(true);

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.esemenyService.getEsemeny(id).subscribe(adat => {
      this.esemeny.set(adat);
      this.betoltes.set(false);
    });
  }
}