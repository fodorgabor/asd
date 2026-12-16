import { Component,OnInit,inject, signal, Output, EventEmitter } from '@angular/core';
import { EsemenyService } from '../services/esemeny-service';
import { Esemeny } from '../models/esemeny.model';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterLink,CommonModule],
  selector: 'app-esemeny-lista-component',
  styleUrl: './esemeny-lista-component.css',
  templateUrl: './esemeny-lista-component.html',
})
export class EsemenyListaComponent  implements OnInit{
  private esemenyService = inject(EsemenyService);

  esemenyek = signal<Esemeny[]>([]);
  betoltes = signal(true);

  @Output() kedvencKivalasztva = new EventEmitter<Esemeny>();

  ngOnInit() {
    this.esemenyService.getEsemenyek().subscribe(adat => {
      this.esemenyek.set(adat);
      this.betoltes.set(false);
    });
  }
  kedvencre(e:Esemeny) {
    this.kedvencKivalasztva.emit(e);
  }
}
