function iniciarForca() {
    // Array de 15 palavras
    const bancoDePalavras = [
        "JAVASCRIPT", "PROGRAMADOR", "COMPUTADOR", "INTERFACE", "SOFTWARE",
        "HARDWARE", "ALGORITMO", "VARIAVEL", "SISTEMA", "INTERNET",
        "NAVEGADOR", "SERVIDOR", "BANCO", "DADOS", "ESTRUTURA"
    ];

    // Sorteia silenciosamente uma palavra
    const palavraSecreta = bancoDePalavras[Math.floor(Math.random() * bancoDePalavras.length)];
    
    // Converte a palavra num array de letras (usando split)
    let arrayPalavra = palavraSecreta.split("");
    
    // Array espelho com underlines
    let arrayEspelho = [];
    for(let i = 0; i < arrayPalavra.length; i++){
        arrayEspelho.push("_");
    }

    let tentativas = 6;
    let acertou = false;

    // Laço while contínuo (roda enquanto tiver vidas e não tiver ganhado)
    while (tentativas > 0 && !acertou) {
        // Exibe o estado atual (usando join para juntar o array numa string)
        let estadoAtual = arrayEspelho.join(" ");
        
        let entrada = prompt(`Forca!\nPalavra: ${estadoAtual}\nChances restantes: ${tentativas}\n\nDigite uma letra:`);
        
        if (entrada === null) break; // Sair do jogo
        
        let letraDigitada = entrada.toUpperCase();

        if (letraDigitada.length !== 1) {
            alert("Digite apenas UMA letra por vez!");
            continue;
        }

        // Verifica se a letra existe na palavra original (usando includes)
        if (arrayPalavra.includes(letraDigitada)) {
            // Laço FOR aninhado para varrer a palavra e checar a posição
            for (let i = 0; i < arrayPalavra.length; i++) {
                if (arrayPalavra[i] === letraDigitada) {
                    arrayEspelho[i] = letraDigitada; // Atualiza o "tabuleiro"
                }
            }
        } else {
            // Subtrai chance
            tentativas--;
            alert(`A letra ${letraDigitada} não existe na palavra. Você perdeu uma chance!`);
        }

        // Verifica se ainda existe algum "_" no espelho. Se não, o jogador ganhou.
        if (!arrayEspelho.includes("_")) {
            acertou = true;
        }
    }

    // Resultado Final
    if (acertou) {
        alert(`PARABÉNS! Você descobriu a palavra: ${palavraSecreta}`);
    } else if (tentativas === 0) {
        alert(`FIM DE JOGO! As tentativas acabaram. A palavra era: ${palavraSecreta}`);
    }
}