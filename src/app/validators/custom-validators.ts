import { AbstractControl, ValidationErrors } from '@angular/forms';

// Validador de DNI español (8 números + letra correcta)
export function dniValidator(control: AbstractControl): ValidationErrors | null {
  if (!control.value) return null;
  const dni = control.value.toUpperCase().trim();
  const regex = /^(\d{8})([A-Z])$/;
  const match = regex.exec(dni);

  if (!match) {
    return { dniInvalido: true };
  }

  const numero = parseInt(match[1], 10);
  const letra = match[2];
  const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
  const letraCorrecta = letras[numero % 23];

  return letra === letraCorrecta ? null : { dniInvalido: true };
}

// Validador de edad mínima a partir de la fecha de nacimiento
export function edadMinimaValidator(minEdad: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const fechaNacimiento = new Date(control.value);
    const hoy = new Date();

    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const mes = hoy.getMonth() - fechaNacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
      edad--;
    }

    return edad >= minEdad ? null : { edadInvalida: { requiredAge: minEdad, actualAge: edad } };
  };
}
