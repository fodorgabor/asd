import { Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Esemeny } from '../models/esemeny.model';
import { EsemenyService } from '../services/esemeny-service';

@Component({
  selector: 'app-esemeny-form-component',
  imports: [NgIf, ReactiveFormsModule, RouterLink],
  templateUrl: '../esemeny-form-component/esemeny-form-component.html',
  styleUrl: '../esemeny-form-component/esemeny-form-component.css'
})
export class EsemenyFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private service = inject(EsemenyService);

  @Input() esemeny?: Esemeny; 
  @Output() mentve = new EventEmitter<Esemeny>(); 
  @Output() torolve = new EventEmitter<number>(); 

  szerkesztes = false;

  urlap = this.fb.group({
    nev: ['', Validators.required],
    sportag: ['', Validators.required],
    datum: ['', Validators.required],
    helyszin: ['', Validators.required],
    leiras: [''],
    kep: ['']
  });

  ngOnInit() {
    if (this.esemeny) {
      this.szerkesztes = true;
      this.urlap.patchValue(this.esemeny);
      return;
    }
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.szerkesztes = true;
      this.service.getEsemeny(id).subscribe(e => {
        if (e) {
          this.esemeny = e;
          this.urlap.patchValue(e);
        }
      });
    }
  }

  mentes() {
    if (this.urlap.invalid) {
      this.urlap.markAllAsTouched();
      return;
    }
    const adat = {
      ...this.urlap.getRawValue(),
      id: this.esemeny?.id ?? 0
    } as Esemeny;

    this.service.mentes(adat).subscribe(mentett => {
      this.mentve.emit(mentett);
      this.router.navigate(['/esemenyek']);
    });
  }

  torles() {
    if (!this.esemeny) return;
    const id = this.esemeny.id;
    this.service.torles(id).subscribe(() => {
      this.torolve.emit(id);
      this.router.navigate(['/esemenyek']);
    });
  }

  hibas(mezo: string): boolean {
    const c = this.urlap.get(mezo);
    return !!c && c.invalid && (c.touched || c.dirty);
  }
}