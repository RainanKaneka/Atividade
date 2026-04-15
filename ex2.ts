class Veiculo {
    constructor(public placa: string, public modelo: string) {}

    calcularTarifa(distancia: number): number {
        return 0; // Implementação base
    }
}

class CarroComum extends Veiculo {
    calcularTarifa(distancia: number): number { return distancia * 2.5; } // [cite: 91]
}

class CarroPremium extends Veiculo {
    calcularTarifa(distancia: number): number { return distancia * 4.0; } // [cite: 92]
}

class Moto extends Veiculo {
    calcularTarifa(distancia: number): number { return distancia * 1.8; } // [cite: 93]
}

