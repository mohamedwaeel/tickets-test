import { Component } from '@angular/core';
import { ControlComponent } from '../shared/control/control.component';
import { ButtonComponent } from '../shared/button/button.component';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [ControlComponent,ButtonComponent],
  templateUrl: './tickets.component.html',
  styleUrl: './tickets.component.css'
})
export class TicketsComponent {

}
