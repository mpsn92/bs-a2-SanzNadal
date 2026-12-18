import { Component, EventEmitter, Output } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { dniValidator, edadMinimaValidator } from '../../validators/custom-validators';
import { InscripcionesService, Inscripcion } from '../../services/inscripciones';

@Component({
  selector: 'app-formulario-inscripcion',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './formulario-inscripcion.html',
})
export class FormularioInscripcion {
  cursos = [
    'Desarrollo Web con Angular',
    'React Avanzado',
    'Vue.js desde Cero',
    'Diseño UI con Tailwind',
    'Bases de Datos SQL',
  ];

  // Estado para modal y alerta de éxito
  mostrarModal = false;
  mostrarAlerta = false;
  ultimaInscripcion: Inscripcion | null = null;

  // Formulario reactivo
  formulario = new FormGroup({
    nombre: new FormControl('', [Validators.required, Validators.minLength(2)]),
    apellidos: new FormControl('', [Validators.required, Validators.minLength(2)]),
    dni: new FormControl('', [Validators.required, dniValidator]),
    correo: new FormControl('', [Validators.required, Validators.email]),
    telefono: new FormControl('', [Validators.required, Validators.pattern(/^[0-9]{9}$/)]),
    fechaNacimiento: new FormControl('', [Validators.required, edadMinimaValidator(16)]),
    curso: new FormControl('', [Validators.required]),
    modalidad: new FormControl('', [Validators.required]),
    condiciones: new FormControl(false, [Validators.requiredTrue]),
  });

  constructor(private inscripcionesService: InscripcionesService) {}

  // Helper para mostrar errores solo si el campo ha sido tocado
  esInvalido(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!(control && control.invalid && control.touched);
  }

  esValido(campo: string): boolean {
    const control = this.formulario.get(campo);
    return !!(control && control.valid && control.touched);
  }

  // Ampliación: porcentaje de campos válidos para barra de progreso
  get progreso(): number {
    const controles = Object.values(this.formulario.controls);
    const validos = controles.filter((c) => c.valid).length;
    return Math.round((validos / controles.length) * 100);
  }

  enviar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    const valores = this.formulario.getRawValue();

    const nueva = this.inscripcionesService.agregar({
      nombre: valores.nombre!.trim(),
      apellidos: valores.apellidos!.trim(),
      dni: valores.dni!.toUpperCase().trim(),
      correo: valores.correo!.trim(),
      telefono: valores.telefono!.trim(),
      fechaNacimiento: valores.fechaNacimiento!,
      curso: valores.curso!,
      modalidad: valores.modalidad as 'presencial' | 'online',
    });

    this.ultimaInscripcion = nueva;
    this.mostrarModal = true;
    this.mostrarAlerta = true;
    this.formulario.reset({ modalidad: '', condiciones: false });
  }

  cerrarModal(): void {
    this.mostrarModal = false;
  }
}
