const meuArray = require("./meuArray")
const meuArray1 = new meuArray(); //criando uma nova instancia

meuArray1.adicionar(5);
meuArray1.adicionar(10);    //adicionando os  numeros pedidos
meuArray1.adicionar(15);

meuArray1.remover(); //removendo o ultimo item da lista

meuArray1.adicionar(20); //adicionando o valor 20 após remover o 15 (ulitmo item)

console.log(meuArray1.verItens());
console.log(meuArray1.obterElemento(1)) //chamamos o item do indice 1, no caso o valor 10
console.log(meuArray1.tamanhoArray());  //mostrando o tamanho do array, que é 3, pois retiramos o 15, mas adicionamos o 20 depois.