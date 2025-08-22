class Humano {  //DEFINIÇÃO DE CLASSE
    altura;
    idade;
    nome;

    andar(){}   //DEFINIÇÃO DE OBJETO
    comer(){}
    respirar(){}
    constructor(_nome){
        this.nome = _nome;
    }

}

const pessoa1 = new Humano("Marina"); //<-- "new" é um operador que "trasforma" classe em objeto -- pessoa1 é o objeto//
pessoa1.altura = 1.68;
pessoa1.idade = 19;

const pessoa2 = new Humano("Guizao"); 
pessoa2.altura = 2.10;
pessoa2.idade = 12;


class Aluno extends Humano { //O humano aqui, deve se chamar de superclass --- para chamar um METODO da superclass,
                             //tenho que usar o SUPER

    ra;
    estudar(){}
    frequnetar(){}
    comer(){super.comer();}
}

const aluno1 = new Aluno();
aluno1.nome = "Tamires";
aluno1.estudar();