abstract class FiguraGeometrica {
    nombre: string = ""

    constructor(nombre: string) {
        this.nombre = nombre
    }

    abstract calcularPerimetro(): number
}

export class Circulo extends FiguraGeometrica {
    constructor(nombre: string, public radio: number){
        super(nombre);
    }

    override calcularPerimetro(): number {
        return 2 * Math.PI * this.radio
    }
}

export class TrianguloEscaleno extends FiguraGeometrica {
    constructor(
        nombre: string,
        public ladoA: number,
        public ladoB: number,
        public ladoC: number
    ) {
            super(nombre);
    }

    override calcularPerimetro(): number {
        return this.ladoA + this.ladoB + this.ladoC
    }
}

export class TrianguloEquilatero extends TrianguloEscaleno {
    constructor(nombre: string, ladoA: number) {
        super(nombre, ladoA, ladoA, ladoA)
    }
}