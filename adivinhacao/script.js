function iniciarAdivinhacao() {
    // Gera um número aleatório de 1 a 50
    const numeroSecreto = Math.floor(Math.random() * 50) + 1;
    let acertou = false;

    // Laço de repetição enquanto não acertar
    while (!acertou) {
        let entrada = prompt("Digite seu palpite (entre 1 e 50):");
        
        // Se o usuário clicar em Cancelar
        if (entrada === null) break;

        // Conversão de dados
        let palpite = Number(entrada);

        // Validação
        if (isNaN(palpite) || palpite === 0) {
            alert("Por favor, digite um número válido.");
            continue;
        }

        // Condicionais
        if (palpite === numeroSecreto) {
            alert("Parabéns! Você acertou. O número secreto era " + numeroSecreto + "!");
            acertou = true;
        } else if (palpite < numeroSecreto) {
            alert("O número secreto é MAIOR que " + palpite + ".");
        } else {
            alert("O número secreto é MENOR que " + palpite + ".");
        }
    }
}