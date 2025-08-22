class Pessoa {
constructor(_nome, _idade) {
    this.nome;
    this.idade;
}

apresentar() {
    console.log('Olá, meu nome é {$this.nome} e tenho {$idade} anos')
}}

const pessoa1 = new Pessoa
pessoa1.nome = "Tiago";
pessoa1.idade = 19;

const pessoa2 = new Pessoa("Marina", 19)

pessoa1.apresentar();
pessoa2.apresentar();