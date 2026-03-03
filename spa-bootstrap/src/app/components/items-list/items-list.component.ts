
import { Component, HostBinding } from '@angular/core';

export interface Item {
  id: number;
  nombre: string;
  descripcion: string;
}

@Component({
  selector: 'app-items-list',
  templateUrl: './items-list.component.html'
})
export class ItemsListComponent {
  @HostBinding('class') hostClass = 'd-block';

  items: Item[] = [
    { id: 1, nombre: 'Angular', descripcion: 'Framework para SPAs' },
    { id: 2, nombre: 'Bootstrap', descripcion: 'Estilos y componentes CSS' }
  ];

  private nextId = 3;

  addItem(nombre: string, descripcion: string) {
    const n = nombre.trim();
    const d = descripcion.trim();
    if (!n) return;
    this.items = [...this.items, { id: this.nextId++, nombre: n, descripcion: d }];
  }

  removeItem(id: number) {
    this.items = this.items.filter(i => i.id !== id);
  }

  trackByIndex(index: number) {
    return index;
  }
}
