class Produto {
    constructor(
        protected nome: string,
        protected preco: number
    ) {}

    // Métodos base que serão sobrescritos [cite: 177, 178, 179]
    calcularDesconto(): number { return 0; }
    calcularFrete(): number { return 0; }

    // Calcula o valor final: preço - desconto + frete [cite: 188, 189, 190]
    obterValorFinal(): number {
        return this.preco - this.calcularDesconto() + this.calcularFrete();
    }
}

class Livro extends Produto {
    // Livro: desconto de 10%, frete fixo de 5 [cite: 185]
    calcularDesconto(): number { return this.preco * 0.10; }
    calcularFrete(): number { return 5; }
}

class Eletronico extends Produto {
    // Eletrônico: desconto de 5%, frete de 15 [cite: 186]
    calcularDesconto(): number { return this.preco * 0.05; }
    calcularFrete(): number { return 15; }
}

class Alimento extends Produto {
    // Alimento: desconto de 2%, frete de 10 [cite: 187]
    calcularDesconto(): number { return this.preco * 0.02; }
    calcularFrete(): number { return 10; }
}

// Exemplo de uso
const kindle = new Eletronico("Kindle Paperwhite", 500);
console.log(`Valor Final do Eletrônico: R$ ${kindle.obterValorFinal().toFixed(2)}`);