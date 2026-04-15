abstract class Prontuario {
    constructor(public paciente: string) {}
    abstract gerarResumo(): string;
}

class ProntuarioCardiologico extends Prontuario {
    gerarResumo(): string { return `Cardio: ${this.paciente} - Checkup ECG`; }
}

class CadastroProntuarios<T extends Prontuario> { // 
    private prontuarios: T[] = [];

    adicionar(p: T): void { this.prontuarios.push(p); }
    listar(): T[] { return this.prontuarios; }
    
    imprimirResumos(): void {
        this.prontuarios.forEach(p => console.log(p.gerarResumo())); // [cite: 315]
    }
}