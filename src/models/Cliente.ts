export class Cliente {
  constructor(
    public readonly id: number,
    public nombres: string,
    public apellidos: string,
    public correo: string,
  ) {
    this.validarDatos();
  }

  obtenerNombreCompleto(): string {
    return `${this.nombres} ${this.apellidos}`;
  }

  actualizarCorreo(nuevoCorreo: string): void {
    this.validarCorreo(nuevoCorreo);
    this.correo = nuevoCorreo;
  }

  obtenerResumen(): string {
    return `${this.obtenerNombreCompleto()} - ${this.correo}`;
  }

  private validarDatos(): void {
    if (!Number.isInteger(this.id) || this.id <= 0) {
      throw new Error("El identificador debe ser un entero mayor que cero.");
    }

    if (this.nombres.trim().length === 0) {
      throw new Error("Los nombres son obligatorios.");
    }

    if (this.apellidos.trim().length === 0) {
      throw new Error("Los apellidos son obligatorios.");
    }

    this.validarCorreo(this.correo);
  }

  private validarCorreo(correo: string): void {
    const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionCorreo.test(correo)) {
      throw new Error("El correo electrónico no es válido.");
    }
  }
}