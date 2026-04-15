abstract class Colaborador {
    constructor(protected nome: string, protected matricula: string) {}
    abstract calcularPagamento(): number;
}

class Efetivo extends Colaborador {
    constructor(nome: string, matricula: string, private salarioMensal: number) {
        super(nome, matricula);
    }
    calcularPagamento(): number { return this.salarioMensal; } // [cite: 134]
}

class Freelancer extends Colaborador {
    constructor(nome: string, matricula: string, private valorHora: number, private horasTrabalhadas: number) {
        super(nome, matricula);
    }
    calcularPagamento(): number { return this.valorHora * this.horasTrabalhadas; } // [cite: 135]
}

function processarPagamentos(colaboradores: Colaborador[]): void {
    for (const c of colaboradores) {
        console.log(`${c.constructor.name}: R$ ${c.calcularPagamento().toFixed(2)}`); // [cite: 162]
    }
}