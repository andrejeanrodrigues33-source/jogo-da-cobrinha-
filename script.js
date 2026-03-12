/**
 * VARIÁVEIS DE CONFIGURAÇÃO
 */
let tamanhoQuadrado = 20;
let velocidade = 100;

let corCobra = "#2ecc71";
let corComida = "#e74c3c";

/**
 * CONFIGURAÇÃO INICIAL
 */
const canvas = document.getElementById("snakeGame");
const ctx = canvas.getContext("2d");

/* IMAGEM DE FUNDO */
const fundo = new Image();
fundo.src = "fundo.png";

/* TELA CHEIA */
function ajustarTela() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

ajustarTela();
window.addEventListener("resize", ajustarTela);

/* OPCIONAL: entrar em fullscreen ao clicar */
document.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        canvas.requestFullscreen();
    }
});

let cobra = [{ x: 200, y: 200 }];
let direcao = { x: 0, y: 0 };
let comida = { x: 0, y: 0 };
let pontos = 0;

criarComida();
main();

/**
 * GAME LOOP
 */
function main() {

    if (verificarGameOver()) {
        alert("Game Over! Pontos: " + pontos);
        location.reload();
        return;
    }

    setTimeout(function () {
        limparTela();
        desenharComida();
        moverCobra();
        desenharCobra();
        main();
    }, velocidade);
}

/**
 * MOVIMENTO
 */
function moverCobra() {

    const novaCabeca = {
        x: cobra[0].x + direcao.x,
        y: cobra[0].y + direcao.y
    };

    cobra.unshift(novaCabeca);

    if (novaCabeca.x === comida.x && novaCabeca.y === comida.y) {
        pontos++;
        criarComida();
    } else {
        cobra.pop();
    }
}

/**
 * DESENHAR COBRA
 */
function desenharCobra() {
    ctx.fillStyle = corCobra;
    cobra.forEach(parte => {
        ctx.fillRect(parte.x, parte.y, tamanhoQuadrado, tamanhoQuadrado);
    });
}

/**
 * DESENHAR COMIDA
 */
function desenharComida() {
    ctx.fillStyle = corComida;
    ctx.fillRect(comida.x, comida.y, tamanhoQuadrado, tamanhoQuadrado);
}

/**
 * CRIAR COMIDA
 */
function criarComida() {
    comida = {
        x: Math.floor(Math.random() * (canvas.width / tamanhoQuadrado)) * tamanhoQuadrado,
        y: Math.floor(Math.random() * (canvas.height / tamanhoQuadrado)) * tamanhoQuadrado
    };
}

/**
 * LIMPAR TELA (AGORA DESENHA O FUNDO)
 */
function limparTela() {

    ctx.drawImage(
        fundo,
        0,
        0,
        canvas.width,
        canvas.height
    );

}

/**
 * GAME OVER
 */
function verificarGameOver() {

    const bateuParede =
        cobra[0].x < 0 ||
        cobra[0].x >= canvas.width ||
        cobra[0].y < 0 ||
        cobra[0].y >= canvas.height;

    const bateuEmSi = cobra.slice(1).some(parte =>
        parte.x === cobra[0].x && parte.y === cobra[0].y
    );

    return bateuParede || bateuEmSi;
}

/**
 * CONTROLES
 */
document.addEventListener("keydown", function (event) {

    if (event.key === "ArrowUp" && direcao.y === 0) {
        direcao = { x: 0, y: -tamanhoQuadrado };
    }

    if (event.key === "ArrowDown" && direcao.y === 0) {
        direcao = { x: 0, y: tamanhoQuadrado };
    }

    if (event.key === "ArrowLeft" && direcao.x === 0) {
        direcao = { x: -tamanhoQuadrado, y: 0 };
    }

    if (event.key === "ArrowRight" && direcao.x === 0) {
        direcao = { x: tamanhoQuadrado, y: 0 };
    }
});