import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 🟢 1. Import FormsModule

@Component({
  selector: 'app-booking-dialog',
  standalone: true, 
  imports: [CommonModule, FormsModule], // 🟢 2. Add FormsModule to imports array
  templateUrl: './booking-dialog.component.html',
  styleUrls: ['./booking-dialog.component.css']
})
export class BookingDialogComponent implements OnInit {
  // Initialize with default values to prevent template errors
  @Input() turno: any = {
    nombre: '',
    apellido: '',
    telefono: '',
    fecha: '',
    hora: '',
    servicio: '',
    conQuien: ''
  };

  // Event to close the modal
  @Output() close = new EventEmitter<void>();

  constructor() {}

  ngOnInit() {
    // 🟢 3. Safety check: If parent passes null/undefined, reset to empty object
    if (!this.turno) {
      this.turno = {
        nombre: '',
        apellido: '',
        telefono: '',
        fecha: '',
        hora: '',
        servicio: '',
        conQuien: ''
      };
    }
  }

  submit() {
    console.log('Enviando reserva:', this.turno);
    // Close the dialog after saving
    this.close.emit();
  }
}