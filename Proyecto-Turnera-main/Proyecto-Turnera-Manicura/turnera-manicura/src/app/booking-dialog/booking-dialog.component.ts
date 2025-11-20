import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-dialog.component.html',
  styleUrls: ['./booking-dialog.component.css']
})
export class BookingDialogComponent implements OnInit {

  @Input() turno: any = {
    nombre: '',
    apellido: '',
    telefono: '',
    fechaHora: '',
    servicio: '',
    conQuien: ''
  };

  @Output() close = new EventEmitter<void>();

  ngOnInit() {
    if (!this.turno) {
      this.turno = {
        nombre: '',
        apellido: '',
        telefono: '',
        fechaHora: '',
        servicio: '',
        conQuien: ''
      };
    }
  }

  submit() {
    console.log('📨 Enviando reserva:', this.turno);
    this.close.emit();
  }
}
