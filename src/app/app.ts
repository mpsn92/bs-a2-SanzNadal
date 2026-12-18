import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormularioInscripcion } from './components/formulario-inscripcion/formulario-inscripcion';
import { TablaInscripciones } from './components/tabla-inscripciones/tabla-inscripciones';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormularioInscripcion, TablaInscripciones],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = 'bs-a2-SanzNadal';
}
