class Repositorio<T> {
    private itens: T[] = []; // [cite: 268]

    adicionar(item: T): void { this.itens.push(item); } // [cite: 269]

    listar(): T[] { return this.itens; } // [cite: 271]

    buscar(indice: number): T | undefined { return this.itens[indice]; } // [cite: 276]

    remover(indice: number): void {
        if (indice >= 0 && indice < this.itens.length) {
            this.itens.splice(indice, 1); // [cite: 279]
        }
    }
}
