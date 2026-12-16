import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class KedvencService {
  private readonly esemenyKulcs = 'kedvenc-esemenyek';
  private readonly csapatKulcs = 'kedvenc-csapatok';

  esemenyIdk = signal<number[]>(this.betolt(this.esemenyKulcs));
  csapatIdk = signal<number[]>(this.betolt(this.csapatKulcs));

  kedvenc(id: number): boolean {
    return this.esemenyIdk().includes(id);
  }

  valt(id: number): void {
    const uj = this.kedvenc(id)
      ? this.esemenyIdk().filter(i => i !== id)
      : [...this.esemenyIdk(), id];
    this.esemenyIdk.set(uj);
    this.ment(this.esemenyKulcs, uj);
  }

  csapatKedvenc(id: number): boolean {
    return this.csapatIdk().includes(id);
  }

  csapatValt(id: number): void {
    const uj = this.csapatKedvenc(id)
      ? this.csapatIdk().filter(i => i !== id)
      : [...this.csapatIdk(), id];
    this.csapatIdk.set(uj);
    this.ment(this.csapatKulcs, uj);
  }

  private betolt(kulcs: string): number[] {
    try {
      const lista: unknown = JSON.parse(localStorage.getItem(kulcs) ?? '[]');
      return Array.isArray(lista) && lista.every(id => typeof id === 'number')
        ? lista
        : [];
    } catch {
      return [];
    }
  }

  private ment(kulcs: string, lista: number[]): void {
    localStorage.setItem(kulcs, JSON.stringify(lista));
  }
}