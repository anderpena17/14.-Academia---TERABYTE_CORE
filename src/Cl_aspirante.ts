enum Condición {
  NORMAL = "i",   BECADO = "ii",
} 
 class Aspirante {
  private _nombre: string;
  private _condición: Condición;
  private _cursoElegido: number; 
 
 constructor(nombre: string, condición: Condición, cursoElegido: number) {
 this._nombre = nombre;
 this._condición = condición;
 this._cursoElegido = cursoElegido;
}
public get nombre(): string {
  return this._nombre;
} 
public get condición(): Condición {
  return this._condición;
} 
public get cursoElegido(): number {
  return this._cursoElegido;
} 
public set nombre(n: string) {
  this._nombre = n;
} 
public set condición(c: Condición) {
  this._condición = c;
} 
public set cursoElegido(cE: number) {
  if (cE === 1 ||cE === 2) {
  this._cursoElegido = cE;}
  else {console.error("El curso elegido no es válido.");}   
}
public calcularMontoAPagar(precioCurso: number): number {
  if (this._condición === Condición.BECADO) { 
  return precioCurso * 0.5;}
  return precioCurso;} }
  
 
 