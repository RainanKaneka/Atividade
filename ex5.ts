class Usuario {
    constructor(
        protected nome: string,
        protected email: string
    ) {}

    exibirPerfil(): void {
        console.log(`Nome: ${this.nome} | Email: ${this.email}`); 
    }
}

class Aluno extends Usuario {
    constructor(nome: string, email: string, private curso: string, private periodo: string) {
        super(nome, email);
    }

    // Sobrescrita com informações de curso e período [cite: 224]
    exibirPerfil(): void {
        super.exibirPerfil();
        console.log(`Aluno do curso ${this.curso} - ${this.periodo}º Período`);
    }
}

class Professor extends Usuario {
    constructor(nome: string, email: string, private titulacao: string, private area: string) {
        super(nome, email);
    }

    // Sobrescrita com titulação e área [cite: 225]
    exibirPerfil(): void {
        super.exibirPerfil();
        console.log(`Professor ${this.titulacao} na área de ${this.area}`);
    }
}

class Coordenador extends Usuario {
    constructor(nome: string, email: string, private departamento: string, private tempoCargo: number) {
        super(nome, email);
    }

    // Sobrescrita com departamento e tempo no cargo [cite: 226]
    exibirPerfil(): void {
        super.exibirPerfil();
        console.log(`Coordenador de ${this.departamento} (${this.tempoCargo} anos no cargo)`);
    }
}

// Demonstração do Polimorfismo [cite: 231]
const usuarios: Usuario[] = [
    new Aluno("Seu Nome", "aluno@fatec.sp.gov.br", "ADS", "3"),
    new Professor("Arley", "arley@fatec.sp.gov.br", "Mestre", "Tecnologia"),
    new Coordenador("Ana", "ana@fatec.sp.gov.br", "TI", 5)
];

console.log("--- Perfis Institucionais ---");
usuarios.forEach(u => u.exibirPerfil());