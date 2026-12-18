import { Injectable, signal } from '@angular/core';

export interface Inscripcion {
  id: number;
  nombre: string;
  apellidos: string;
  dni: string;
  correo: string;
  telefono: string;
  fechaNacimiento: string;
  curso: string;
  modalidad: 'presencial' | 'online';
  fechaInscripcion: string;
}

@Injectable({
  providedIn: 'root',
})
export class InscripcionesService {
  private nextId = 1;
  private _inscripciones = signal<Inscripcion[]>([]);

  readonly inscripciones = this._inscripciones.asReadonly();

  agregar(datos: Omit<Inscripcion, 'id' | 'fechaInscripcion'>): Inscripcion {
    const nueva: Inscripcion = {
      ...datos,
      id: this.nextId++,
      fechaInscripcion: new Date().toLocaleDateString('es-ES'),
    };
    this._inscripciones.update((lista) => [...lista, nueva]);
    return nueva;
  }

  eliminar(id: number): void {
    this._inscripciones.update((lista) => lista.filter((i) => i.id !== id));
  }
}
