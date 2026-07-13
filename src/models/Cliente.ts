export class Cliente {
  constructor(
    public readonly id: number,
    public nombres: string,
    public apellidos: string,
    public correo: string,
  ) {}
}