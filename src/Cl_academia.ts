import { Aspirante, Condición } from "./Cl_aspirante.ts"; 
 
class Academia {
  private _cursos = {
    1: { nombre: "Matemáticas", precio: 10, cupos: 5, inscritos: 0 },
    2: { nombre: "Química", precio: 15, cupos: 4, inscritos: 0 },
  }; 
  private _montoTotalRecibido = 0;
  private _procesarAspirantes: { nombre: string; monto: number }[] = [];

  public get cursos() {
    return this._cursos;
  } 
  public get montoTotalRecibido(): number {
    return this._montoTotalRecibido;}
  public procesarAspirantes (aspirante: Aspirante): void {
    