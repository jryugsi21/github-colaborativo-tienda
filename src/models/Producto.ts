export class Producto {
  constructor(
    public readonly id: number,
    public nombre: string,
    public precio: number,
    public stock: number,
  ) {
    this.validarDatos();
  }

  actualizarStock(cantidad: number): void {
    if (!Number.isInteger(cantidad)) {
      throw new Error("La cantidad debe ser un número entero.");
    }

    const nuevoStock = this.stock + cantidad;

    if (nuevoStock < 0) {
      throw new Error("No existe suficiente stock.");
    }

    this.stock = nuevoStock;
  }

  aplicarDescuento(porcentaje: number): void {
    if (porcentaje <= 0 || porcentaje > 100) {
      throw new Error("El descuento debe estar entre 1 y 100.");
    }

    const descuento = this.precio * (porcentaje / 100);

    this.precio = Number(
      (this.precio - descuento).toFixed(2),
    );
  }

  obtenerResumen(): string {
    return `${this.nombre} - $${this.precio.toFixed(2)} - Stock: ${this.stock}`;
  }

  private validarDatos(): void {
    if (!Number.isInteger(this.id) || this.id <= 0) {
      throw new Error("El identificador debe ser un entero mayor que cero.");
    }

    if (this.nombre.trim().length === 0) {
      throw new Error("El nombre del producto es obligatorio.");
    }

    if (this.precio <= 0) {
      throw new Error("El precio debe ser mayor que cero.");
    }

    if (!Number.isInteger(this.stock) || this.stock < 0) {
      throw new Error("El stock debe ser un entero mayor o igual a cero.");
    }
  }
}