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

const X = [
    [80, 3],
    [120, 4],
    [50, 2]
];

const W = [
    [3],
    [20]
];

const Y = multiplicarMatrizes(X, W);

console.log(Y);