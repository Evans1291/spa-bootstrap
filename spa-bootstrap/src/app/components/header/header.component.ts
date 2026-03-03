import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  title = 'Mi primera SPA con Angular + Bootstrap';
  description = 'Demostración de componentes, listas y formularios con template refs (#).';
}
