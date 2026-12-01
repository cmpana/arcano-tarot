export function calcularArcanoPessoal(dataNascimento: string): number {
  
    const numeros = dataNascimento.replace(/\D/g, ''); 
    
    let soma = 0;
   
    for (const char of numeros) {
        soma += parseInt(char, 10);
    }

    while (soma > 22) {
        let novaSoma = 0;
        const somaString = soma.toString();
        for (const char of somaString) {
            novaSoma += parseInt(char, 10);
        }
        soma = novaSoma;
    }

    return soma;
}
