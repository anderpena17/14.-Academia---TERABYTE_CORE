class Aspirante {
    nombre: string;
    condición: 'normal' | 'becado';
    cursoElegido: number;

    constructor(nombre: string, condición: 'normal' | 'becado', cursoElegido: number) {
        this.nombre = nombre;
        this.condición = condición;
        this.cursoElegido = cursoElegido;
    }

    calcularMontoAPagar(precioCurso: number): number {
        return this.condición === 'becado' ? precioCurso * 0.5 : precioCurso;
    }
}