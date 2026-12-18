import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InscripcionesService } from '../../services/inscripciones';

@Component({
  selector: 'app-tabla-inscripciones',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabla-inscripciones.html',
})
export class TablaInscripciones {
  private service = inject(InscripcionesService);
  inscripciones = this.service.inscripciones;

  eliminar(id: number): void {
    this.service.eliminar(id);
  }
}
