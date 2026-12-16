import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NgIf } from '@angular/common';
import { finalize } from 'rxjs';
import { KapcsolatService } from '../services/kapcsolat.service';

@Component({
  imports: [NgIf, ReactiveFormsModule],
  selector: 'app-kapcsolat-component',
  styleUrl: './kapcsolat-component.css',
  templateUrl: './kapcsolat-component.html',
})
export class KapcsolatComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly kapcsolatService = inject(KapcsolatService);

  readonly kuldesFolyamatban = signal(false);
  readonly sikeresKuldes = signal(false);
  readonly hiba = signal('');

  readonly kapcsolatForm = this.formBuilder.nonNullable.group({
    nev: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    targy: ['', Validators.required],
    uzenet: ['', [Validators.required, Validators.minLength(10)]]
  });

  kuldes(): void {
    this.sikeresKuldes.set(false);
    this.hiba.set('');

    if (this.kapcsolatForm.invalid) {
      this.kapcsolatForm.markAllAsTouched();
      return;
    }

    this.kuldesFolyamatban.set(true);
    this.kapcsolatService.kuldes(this.kapcsolatForm.getRawValue())
      .pipe(finalize(() => this.kuldesFolyamatban.set(false)))
      .subscribe({
        next: sikeres => {
          if (sikeres) {
            this.sikeresKuldes.set(true);
            this.kapcsolatForm.reset();
          } else {
            this.hiba.set('Az üzenet küldése nem sikerült. Kérjük, próbáld újra.');
          }
        },
        error: () => {
          this.hiba.set('Az üzenet küldése nem sikerült. Kérjük, próbáld újra.');
        }
      });
  }
}
