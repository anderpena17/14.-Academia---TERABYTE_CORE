class Academia {
    private cursos: { [key: number]: { nombre: string; precio: number; cupos: number } };
    private inscritosPorCurso: { [key: number]: number };
    private montoTotalRecibido: number;

    constructor() {
        this.cursos = {
            1: { nombre: 'Matemáticas', precio: 10, cupos: 5 },
            2: { nombre: 'Química', precio: 15, cupos: 4 },
        };
        this.inscritosPorCurso = { 1: 0, 2: 0 };
        this.montoTotalRecibido = 0;
    }

    procesarAspirantes(aspirantes: Aspirante[]): void {
        console.log("--- Reporte de Pagos por Aspirante ---");
        aspirantes.forEach(aspirante => {
            const curso = this.cursos[aspirante.cursoElegido];
            if (!curso) {
                console.log(`Error: Curso ${aspirante.cursoElegido} no encontrado para ${aspirante.nombre}`);
                return;
            }

            const montoAPagar = aspirante.calcularMontoAPagar(curso.precio);
            console.log(`${aspirante.nombre} debe pagar $${montoAPagar}`);

            // Verificar cupos antes de la inscripción
            if (this.inscritosPorCurso[aspirante.cursoElegido] < curso.cupos) {
                this.inscritosPorCurso[aspirante.cursoElegido]++;
                this.montoTotalRecibido += montoAPagar;
            }
        });
    }

    generarReporteFinal(): void {
        console.log("\n--- Reporte de la Academia ---");
        for (const id in this.inscritosPorCurso) {
            console.log(`Se inscribieron ${this.inscritosPorCurso[id]} estudiantes en ${this.cursos[id].nombre}`);
        }
        console.log(`La academia recibe un total de $${this.montoTotalRecibido}`);
    }
}