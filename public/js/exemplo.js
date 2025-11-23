const nome = "Mário Lima";
let nome2 = "Mário Lima";
let pessoaDefault = {
    nome: "Mário Lima";
    idade: "44";
    trabalho: "Programador";
}

let nomes = ["Mário Lima", "Maria Silva", "Pedro Silva"]

let pessoasListaVazia =[];

let pessoas = [
    {
    nome: "Mário Lima";
    idade: "44";
    trabalho: "Programador";
    },
    {
    nome: "Maria Silva";
    idade: "35";
    trabalho: "UX/UI Designer";
    }
];

//console.log("Valor inicial:")
//console.log(nome2);

//nome2 = "Pedro Silva";

//console.log("Valor alterado:")
//console.log(nome2);

function alterarNome() {
    nome2: "Maria Silva";
    console.log("Valor alterado");
    console.log(nome2);
}
function recebeEAlteraNome(novoNome) {
    nome2 = novoNome;
    console.log("Valor alterado recebendo um nome:");
    console.log(nome2);
}

function imprimirPessoa(pessoa) {
    console.log("Nome:");
    console.log(pessoa.nome);

    console.log("Idade:");
    console.log(pessoa.idade);

    console.log("trabalho:");
    console.log(pessoa.trabalho);
}

function adicionarPessoa(pessoa) {
    pessoas.push(pessoa);
}

function imprimirPessoas() {
    pessoas.forEach((item) => {
        console.log("Nome:");
        console.log(item.nome);

        console.log("Idade:");
        console.log(item.idade);

        console.log("trabalho:");
        console.log(item.trabalho);
    })
}

imprimirPessoas();

adicionarPessoa({
    nome: "Pedro Silva",
    idade: "28",
    trabalho: "porteiro"
});

//console.log(pessoas);

//console.log(pessoas);

//console.log(nomes[0]);

//imprimirPessoa(pessoaDefault);

//imprimirPessoa({
    //nome: "Maria Silva";
    //idade: "33";
    //trabalho: "UX/UI Designer";
//});


//recebeEAlteraNome("João Silva Pereira");
//recebeEAlteraNome("Maria Silva Pereira");


//alterarNome();