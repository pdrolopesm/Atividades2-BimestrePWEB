function iniciarJokenpo() {
    // Recebe e trata a entrada do jogador (Tudo minúsculo e sem espaços sobrando)
    let entrada = prompt("Escolha: pedra, papel ou tesoura");
    if (entrada === null) return;
    
    let escolhaJogador = entrada.toLowerCase().trim();

    // Verificação e uso de operadores lógicos (|| OU)
    if (escolhaJogador !== "pedra" && escolhaJogador !== "papel" && escolhaJogador !== "tesoura") {
        alert("Opção inválida! Você deve digitar pedra, papel ou tesoura.");
        return;
    }

    // Mapeamento e sorteio do computador
    const opcoes = ["pedra", "papel", "tesoura"];
    let numeroAleatorio = Math.floor(Math.random() * 3); // 0, 1 ou 2
    let escolhaComputador = opcoes[numeroAleatorio];

    // Lógica para determinar o vencedor
    let resultado = "";

    if (escolhaJogador === escolhaComputador) {
        resultado = "Tivemos um EMPATE!";
    } else if (
        (escolhaJogador === "pedra" && escolhaComputador === "tesoura") ||
        (escolhaJogador === "papel" && escolhaComputador === "pedra") ||
        (escolhaJogador === "tesoura" && escolhaComputador === "papel")
    ) {
        resultado = "VITÓRIA! Você ganhou do computador!";
    } else {
        resultado = "DERROTA! O computador ganhou de você!";
    }

    alert(`Você escolheu: ${escolhaJogador}\nComputador escolheu: ${escolhaComputador}\n\nRESULTADO: ${resultado}`);
}