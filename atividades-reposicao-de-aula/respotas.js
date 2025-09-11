
/*

QUESTÃO 1 - Usando como base o código realizado em aula, o tamanho do
array começa em zero e como não temos nenhum elemento nele, o tamanho fica zerado mesmo.

QUESTÃO 2 - O tamnho do array será 2, pois quando usamos o metodo adicionar, o tamanho do array
é aumentado em 1, então temos 3 elementos: 10, 20 e 30. Porém temos também o metodo remover, o
qual remove o ultimo elemento e ainda diminui em 1 o tamanho do array, sendo assim, de 3 ele cai
para 2 novamente.

QUESTÃO 3 - O console chamará o elemento "b", porque no JavaScript, o índice do array sempre começa
em 0, depois vem o 1 e assim vai. Sendo assim, o elemento "a" está no indice 0,  "b" que está no 1
(que foi o que o metodo obterElemento chamou, o item que está no índice 1) e o "c" que está no indice 2.

QUESTÃO 4 - remover()
    {
        if(this.tamanho === 0){
            return undefined;
        }
            R: Aqui o próprio metodo diz para nós que se ele for camado e o tamanho do array for
            igual a zero ele vai retornar undefined para nós.


QUESTÃO 5 -  Quando temos um atributo com o # antes do nome dele, chamamos isso de atributo privado.
Isso serve para que o encapsulamento possa ser feito, já que gracas ao #, não conseguimos acessar o 
atributo que estiver junto dele fora da classe da qual ele pertence.

QUESTÃO 6 - O resultado mostrado pelo metodo verItems vai ser apenas os itens 25 e 30, pois depois que
o 5 e 15 são adicionados, temos o metodo limpar, o qual limpa o array e tira todos os elementos que estão
dentro dele. Como os 25 e 30 só são adicionados depois, eles aparecem no resultado final.

QUESTÃO 7 - O resultado será "banana", pois a constante itemRemovido salva o item que é retirado da lista
(no caso do código, o ultimo item, o mesmo que é salvo no metodo remover) e é ele que é chamado no console.log.

QUESTÃO 8 - A primeira chamada retornará 100, pois ele está no o primeiro índice que no caso é 0, a segunda
e terceira chamada retornarão undefined, pois tanto o indice 2 e o -1 não existem no array.

QUESTÃO 9 - Como citei brevemente antes, o uso do # serve para privar os atributos e realizar o encapsulamento
fazendo com que os atributos privados só podem ser alterados ou acessados dentro da classe que eles pertencem
protegendo esses dados.

QUESTÃO 10 - 







*/