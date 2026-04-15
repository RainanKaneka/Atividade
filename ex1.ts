abstract class MaterialBiblioteca {
    constructor(
        protected titulo: string,
        protected codigo: string
    ) {}

    abstract calcularPrazoEmprestimo(): number;

    exibirResumo(): void {
        console.log(`${this.constructor.name} - ${this.titulo} - Prazo: ${this.calcularPrazoEmprestimo()} dias`);
    }
}

class LivroBiblioteca extends MaterialBiblioteca {
    calcularPrazoEmprestimo(): number { return 7; } 
}

class Revista extends MaterialBiblioteca {
    calcularPrazoEmprestimo(): number { return 3; } 
}

class Tese extends MaterialBiblioteca {
    calcularPrazoEmprestimo(): number { return 10; } 
}


const materiais: MaterialBiblioteca[] = [
    new LivroBiblioteca("Estruturas de Dados", "L001"),
    new Revista("Tech Mensal", "R002"),
    new Tese("IA no Cotidiano", "T003")
];

materiais.forEach(m => m.exibirResumo());