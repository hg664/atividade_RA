function multiplicarMatrizes(X, W) {
    let resultado = [];

    for (let i = 0; i < X.length; i++) {
        let soma = 0;

        for (let j = 0; j < W.length; j++) {
            soma += X[i][j] * W[j][0];
        }

        resultado.push([soma]);
    }

    return resultado;
}

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const leitor = rl[Symbol.asyncIterator]();

async function perguntar(texto) {
    rl.setPrompt(texto);
    rl.prompt();

    const entrada = await leitor.next();

    if (entrada.done) {
        rl.close();
        throw new Error("Entrada encerrada antes de todas as perguntas serem respondidas.");
    }

    const resposta = entrada.value;
    const numero = Number(resposta.replace(",", "."));

    if (Number.isNaN(numero)) {
        console.log("Digite um numero valido.");
        return perguntar(texto);
    }

    return numero;
}

async function iniciar() {
    const features = [
        {
            nome: "Area m2",
            perguntaQuantidade: "Me diga a quantidade de m2: ",
            perguntaValor: "Me diga o valor da feature Area m2: "
        },
        {
            nome: "Quartos",
            perguntaQuantidade: "Me diga a quantidade de quartos: ",
            perguntaValor: "Me diga o valor da feature Quartos: "
        },
        {
            nome: "Banheiros",
            perguntaQuantidade: "Me diga a quantidade de banheiros: ",
            perguntaValor: "Me diga o valor da feature Banheiros: "
        },
        {
            nome: "Cozinhas",
            perguntaQuantidade: "Me diga a quantidade de cozinhas: ",
            perguntaValor: "Me diga o valor da feature Cozinhas: "
        },
        {
            nome: "Comodos diversos",
            perguntaQuantidade: "Me diga quantos comodos diversos tem: ",
            perguntaValor: "Me diga o valor da feature Comodos diversos: "
        }
    ];

    const valoresImovel = [];
    const pesosFeatures = [];

    console.log("Digite as quantidades do imovel:");

    for (const feature of features) {
        const valor = await perguntar(feature.perguntaQuantidade);
        valoresImovel.push(valor);
    }

    console.log("\nDigite os valores das features:");

    for (const feature of features) {
        const peso = await perguntar(feature.perguntaValor);
        pesosFeatures.push([peso]);
    }

    const X = [valoresImovel];
    const W = pesosFeatures;
    const Y = multiplicarMatrizes(X, W);

    console.log("\nMatriz X (features):");
    console.table(X);

    console.log("Ordem das features:");
    console.table(features.map((feature) => feature.nome));

    console.log("Matriz W (valores/pesos):");
    console.table(W);

    console.log("Resultado da multiplicacao X * W:");
    console.table(Y);

    rl.close();
}

iniciar();