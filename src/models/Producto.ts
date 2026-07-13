export class Producto {
  constructor(
    public readonly id: number,
    public nombre: string,
    public precio: number,
    public stock: number,
  ) {}
}