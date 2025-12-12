function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function calcular() {  
    let inputRaw = document.getElementById('salarioBruto').value;
    // converte formato BR para formato numérico padrão
    let inputVal = inputRaw.replace('.', '').replace(',', '.'); 
    let salario = parseFloat(inputVal);

    const erroDiv = document.getElementById('msgErro');
    const resDiv = document.getElementById('areaResultado');

    // Validação
    if (isNaN(salario) || inputRaw.trim() === "" || salario < 0) {
        erroDiv.style.display = 'block';
        erroDiv.innerText = "Erro: Insira um valor válido.";
        resDiv.style.display = 'none';
        return;
    }

    erroDiv.style.display = 'none';
    resDiv.style.display = 'block';

    // 1. CÁLCULO DO INSS
    let inss = 0;
    let tetoINSS = 8157.41; 
    
    // Tabelinha
    if (salario <= 1518.00) {
        inss = salario * 0.075;
    } else if (salario <= 2793.88) {
        inss = (1518.00 * 0.075) + ((salario - 1518.00) * 0.09);
    } else if (salario <= 4190.83) {
        inss = (1518.00 * 0.075) + ((2793.88 - 1518.00) * 0.09) + ((salario - 2793.88) * 0.12);
    } else if (salario <= tetoINSS) {
        inss = (1518.00 * 0.075) + ((2793.88 - 1518.00) * 0.09) + ((4190.83 - 2793.88) * 0.12) + ((salario - 4190.83) * 0.14);
    } else {
        inss = (1518.00 * 0.075) + ((2793.88 - 1518.00) * 0.09) + ((4190.83 - 2793.88) * 0.12) + ((tetoINSS - 4190.83) * 0.14);
    }

    // 2. CÁLCULO DO IRRF
    let baseIRRF = salario - inss;
    let irrf = 0;
    
    if (baseIRRF <= 2428.80) {
        irrf = 0;
    } else if (baseIRRF <= 2826.65) {
        irrf = (baseIRRF * 0.075) - 182.16;
    } else if (baseIRRF <= 3751.05) {
        irrf = (baseIRRF * 0.15) - 394.16;
    } else if (baseIRRF <= 4664.68) {
        irrf = (baseIRRF * 0.225) - 675.49;
    } else {
        irrf = (baseIRRF * 0.275) - 908.73;
    }

    if (irrf < 0) irrf = 0;

    let liquido = salario - inss - irrf;

    document.getElementById('resBruto').innerText = formatarMoeda(salario);
    document.getElementById('resINSS').innerText = "- " + formatarMoeda(inss);
    document.getElementById('resIRRF').innerText = "- " + formatarMoeda(irrf);
    document.getElementById('resLiquido').innerText = formatarMoeda(liquido);
}