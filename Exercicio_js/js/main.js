console.log("JavaScript carregado com sucesso!")

// 1
function aumentoSalario() {
    let nome = document.getElementById("nome1").value
    let salario = parseFloat(document.getElementById("salario1").value)
    
    if (isNaN(salario) || salario <= 0) {
        document.getElementById("resultado1").innerHTML = 
            "<span style='color: red;'> Insira um salário válido!</span>"
        return
    }
    
    let novoSalario = salario * 1.25
    document.getElementById("resultado1").innerHTML = 
        `<span style='color: #27ae60;'>${nome || "Funcionário"}, novo salário: <strong>R$ ${novoSalario.toFixed(2)}</strong> (Aumento de 25%)</span>`
}

//2
function converterTempo() {
    let segundos = parseInt(document.getElementById("segundos").value)
    
    if (isNaN(segundos) || segundos < 0) {
        document.getElementById("resultado2").innerHTML = 
            "<span style='color: red;'> Insira segundos válidos!</span>"
        return
    }
    
    let horas = Math.floor(segundos / 3600)
    let minutos = Math.floor((segundos % 3600) / 60)
    let segRestantes = segundos % 60
    
    document.getElementById("resultado2").innerHTML = 
        `<span style='color: #27ae60;'> ${horas.toString().padStart(2, '0')}:${minutos.toString().padStart(2, '0')}:${segRestantes.toString().padStart(2, '0')}</span>`
}

// 3
function calcularSalarioHoras() {
    let horas = parseFloat(document.getElementById("horas").value)
    let salMinimo = parseFloat(document.getElementById("salMinimo").value)
    
    if (isNaN(horas) || isNaN(salMinimo) || horas < 0 || salMinimo <= 0) {
        document.getElementById("resultado3").innerHTML = 
            "<span style='color: red;'> Dados inválidos!</span>"
        return
    }
    
    let valorHora = salMinimo / 2
    let salarioBruto = horas * valorHora
    let imposto = salarioBruto * 0.03
    let salarioReceber = salarioBruto - imposto
    
    document.getElementById("resultado3").innerHTML = `
        <div> Bruto: <strong>R$ ${salarioBruto.toFixed(2)}</strong></div>
        <div> Imposto 3%: <strong>-R$ ${imposto.toFixed(2)}</strong></div>
        <div style='color: #27ae60; font-size: 1.2em; margin-top: 10px;'>
            A receber: <strong>R$ ${salarioReceber.toFixed(2)}</strong>
        </div>
    `
}

//4
 function calcularSaldo() {
        let salario = parseFloat(document.getElementById("salario").value)
        let cheque1 = parseFloat(document.getElementById("cheque1").value)
        let cheque2 = parseFloat(document.getElementById("cheque2").value)
        let cpmf = 0.0038
        let totalRetirada = cheque1 + cheque2
        let cpmfTotal = totalRetirada * cpmf
        let saldo = salario - totalRetirada - cpmfTotal
        
        document.getElementById("resultado4").innerHTML = 
            `<strong>Saldo atual: R$ ${saldo.toFixed(2)}</strong>`
    }

// 5
function calcularPao() {
        let farinhaKg = parseFloat(document.getElementById("farinhaKg").value)
        let valorFarinha = parseFloat(document.getElementById("valorFarinha").value)
        let aguaL = parseFloat(document.getElementById("aguaL").value)
        let valorAgua = parseFloat(document.getElementById("valorAgua").value)
        let energia = parseFloat(document.getElementById("energia").value)
        let valorKwh = parseFloat(document.getElementById("valorKwh").value)
        let imposto = parseFloat(document.getElementById("imposto").value) / 100
        
        let custoFarinha = farinhaKg * valorFarinha
        let custoAgua = aguaL * valorAgua
        let custoEnergia = energia * valorKwh
        let precoCusto = custoFarinha + custoAgua + custoEnergia
        let precoCustoImposto = precoCusto * (1 + imposto)
        let precoVenda = precoCustoImposto * 1.30
        
        document.getElementById("resultado5").innerHTML = `
            Preço de custo: <strong>R$ ${precoCusto.toFixed(2)}</strong><br>
            Preço de venda (30% lucro): <strong>R$ ${precoVenda.toFixed(2)}</strong>
        `
    }

    //6
    function calcularLocadora() {
    let taxaDia = parseFloat(document.getElementById("taxaDia").value)
    let taxaKm = parseFloat(document.getElementById("taxaKm").value)
    let dias = parseInt(document.getElementById("dias").value)
    let kmRodados = parseFloat(document.getElementById("kmRodados").value)
    
    let valorFixo = taxaDia * dias
    let descontoFixo = valorFixo * 0.10
    let valorFixoLiquido = valorFixo - descontoFixo
    let valorKm = kmRodados * taxaKm
    let totalAluguel = valorFixoLiquido + valorKm
    
    document.getElementById("resultado6").innerHTML = `
        Total aluguel: <strong>R$ ${totalAluguel.toFixed(2)}</strong><br>
        Desconto taxa fixa: <strong>R$ ${descontoFixo.toFixed(2)}</strong><br>
        Dias: <strong>${dias}</strong> | KM: <strong>${kmRodados}</strong>
    `
}

//7
function calcularAtraso() {
    let valorConta = parseFloat(document.getElementById("valorConta").value)
    let diasAtraso = parseInt(document.getElementById("diasAtraso").value)
    let multaFixa = parseFloat(document.getElementById("multaFixa").value)
    let jurosDia = parseFloat(document.getElementById("jurosDia").value) / 100
    
    if (isNaN(valorConta) || isNaN(diasAtraso) || isNaN(multaFixa) || isNaN(jurosDia)) {
        document.getElementById("resultado7").innerHTML = "<span style='color: red;'> Dados inválidos!</span>"
        return
    }
    
    let valorMulta = valorConta + multaFixa
    let valorJuros = valorMulta * jurosDia * diasAtraso
    let totalPagar = valorMulta + valorJuros
    
    document.getElementById("resultado7").innerHTML = `
        <div>Conta: R$ ${valorConta.toFixed(2)}</div>
        <div>Multa fixa: R$ ${multaFixa.toFixed(2)}</div>
        <div> ${diasAtraso} dias × ${jurosDia*100}% = R$ ${valorJuros.toFixed(2)}</div>
        <div style='color: #e74c3c; font-size: 1.4em; border-top: 2px solid #e74c3c; padding-top: 10px;'>
             <strong>Total: R$ ${totalPagar.toFixed(2)}</strong>
        </div>
    `
}


//8
function calcularTarifa() {
    let nome = document.getElementById("nomeCliente").value
    let saldoSemestre = parseFloat(document.getElementById("saldoSemestre").value)
    
    if (!nome || isNaN(saldoSemestre) || saldoSemestre < 0) {
        document.getElementById("resultado8").innerHTML = "<span style='color: red;'> Dados inválidos!</span>"
        return
    }
    
    let saldoMensal = saldoSemestre / 6
    let tarifa, plano, cor
    
    if (saldoMensal < 1000) {
        tarifa = 25.00
        plano = "Básica"
        cor = "#3edce7"
    } else if (saldoMensal <= 2000) {
        tarifa = 20.00
        plano = "Prata"
        cor = "#cad6cf"
    } else if (saldoMensal <= 3500) {
        tarifa = 13.00
        plano = " Ouro"
        cor = "#f1cf0f"
    } else {
        tarifa = 0.00
        plano = "Prêmio (ISENTA)"
        cor = "#c939e6"
    }
    
    document.getElementById("resultado8").innerHTML = `
        <div style='color: ${cor}; font-size: 1.3em;'>${plano}</div>
        <div>Tarifa: <strong>R$ ${tarifa.toFixed(2)}</strong></div>
        <div> Saldo médio mensal: R$ ${saldoMensal.toFixed(2)}</div>
    `
}


//9

function calcularPulverizacao() {
    
    let nome = document.getElementById("nomeFazendeiro").value.trim()
    let tipo = parseInt(document.getElementById("tipoPulver").value)
    let area = parseFloat(document.getElementById("areaAcres").value)
    
    
    if (!nome) {
        mostrarErro9(" Nome do fazendeiro obrigatório!")
        return
    }
    if (isNaN(tipo) || tipo < 1 || tipo > 4) {
        mostrarErro9(" Tipo deve ser 1, 2, 3 ou 4!")
        return
    }
    if (isNaN(area) || area <= 0) {
        mostrarErro9(" Área deve ser maior que 0!")
        return
    }
    
  
    let custoAcre = 0
    let tipoDescricao = ""
    switch(tipo) {
        case 1: 
            custoAcre = 5.00
            tipoDescricao = " Ervas daninhas"
            break
        case 2: 
            custoAcre = 10.00
            tipoDescricao = " Gafanhotos"
            break
        case 3: 
            custoAcre = 15.00
            tipoDescricao = " Broca"
            break
        case 4: 
            custoAcre = 25.00
            tipoDescricao = " Tudo acima"
            break
    }
    
   
    let custoBruto = area * custoAcre
    
    let custoAposArea = custoBruto
    let descontoArea = 0
    if (area > 300) {
        descontoArea = custoBruto * 0.05
        custoAposArea = custoBruto - descontoArea
    }
    

    let custoFinal = custoAposArea
    let descontoExcedente = 0
    if (custoBruto > 1750) {
         let excedente = custoBruto - 1750
            descontoExcedente = excedente * 0.10
            custoFinal = custoAposArea - descontoExcedente
    }
    

    let resultadoHTML = `
        <div style='font-size: 1.3em; color: #2c3e50; margin-bottom: 15px;'>
            <strong>${nome.toUpperCase()}</strong>
        </div>
        <div style='background: #ecf0f1; padding: 12px; border-radius: 8px; margin: 10px 0;'>
            <div><strong> Área:</strong> ${area.toLocaleString('pt-BR')} acres</div>
            <div><strong> Tipo ${tipo}:</strong> ${tipoDescricao} (R$ ${custoAcre.toFixed(2)}/acre)</div>
        </div>
        <div style='background: #f8f9fa; padding: 10px; border-radius: 6px; margin: 8px 0;'>
            <div><strong> Custo bruto:</strong> R$ ${custoBruto.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</div>
            ${area > 300 ? 
                `<div> Desconto área (5%): <strong>-R$ ${descontoArea.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</strong></div>` : 
                `<div>Sem desconto área</div>`
            }
            <div><strong>Após área:</strong> R$ ${custoAposArea.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</div>
            ${custoBruto > 1750 ? 
                `<div> Desconto excedente (10%): <strong>-R$ ${descontoExcedente.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</strong></div>` : 
                `<div> Sem desconto excedente</div>`
            }
        </div>
        <div style='color: #27ae60; font-size: 1.6em; font-weight: bold; 
                    border: 3px solid #27ae60; padding: 15px; 
                    border-radius: 12px; text-align: center; 
                    background: linear-gradient(135deg, #d5f4e6, #ffffff);'>
            <strong>VALOR FINAL</strong><br>
            <span style='font-size: 2em;'>R$ ${custoFinal.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</span>
        </div>
    `
    
    document.getElementById("resultado9").innerHTML = resultadoHTML
}


function mostrarErro9(mensagem) {
    document.getElementById("resultado9").innerHTML = 
        `<div style='color: #e74c3c; font-size: 1.2em; text-align: center; padding: 20px;'>
            ${mensagem}
        </div>`
}


function exemploPulverizacao() {
    // Exemplo com AMBOS descontos
    document.getElementById("nomeFazendeiro").value = "José da Silva"
    document.getElementById("tipoPulver").value = "4"
    document.getElementById("areaAcres").value = "400"
    calcularPulverizacao()
}

//10
function calcularCombustivel() {
    let nomePosto = document.getElementById("nomePosto").value
    let consumoAnual = parseFloat(document.getElementById("consumoAnual").value)
    
    if (!nomePosto || isNaN(consumoAnual) || consumoAnual < 0) {
        document.getElementById("resultado10").innerHTML = "<span style='color: red;'> Dados inválidos!</span>"
        return
    }
    
    let precoAtual = 2.13
    let consumoMensal = consumoAnual / 12
    let aumento = consumoMensal <= 50000 ? 0.20 : 0.12
    let novoPreco = precoAtual * (1 + aumento)
    
    document.getElementById("resultado10").innerHTML = `
        <div> ${nomePosto}</div>
        <div> Consumo anual: ${consumoAnual.toLocaleString('pt-BR')} L</div>
        <div>Mensal médio: ${consumoMensal.toLocaleString('pt-BR')} L</div>
        <div style='color: ${aumento === 0.20 ? "#e67e22" : "#27ae60"}; font-size: 1.4em;'>
             Novo preço: <strong>R$ ${novoPreco.toFixed(3)}</strong> ${aumento === 0.20 ? "(+20%)" : "(+12%)"}
        </div>
    `
}

//11
function mostrarPares() {
    let inicio = parseInt(document.getElementById("inicioPares").value)
    let fim = parseInt(document.getElementById("fimPares").value)
    
    if (isNaN(inicio) || isNaN(fim) || inicio > fim) {
        document.getElementById("resultado11").innerHTML = "<span style='color: red;'>Início < Fim!</span>"
        return
    }
    
    let pares = []
    for (let i = inicio; i <= fim; i++) {
        if (i % 2 === 0) pares.push(i)
    }
    
    document.getElementById("resultado11").innerHTML = `
        <div>Pares ${inicio} → ${fim}: <strong>${pares.length}</strong> números</div>
        <div style='font-family: monospace; background: #ecf0f1; padding: 15px; border-radius: 8px; max-height: 120px; overflow-y: auto; white-space: nowrap;'>
            ${pares.join(' ')}
        </div>
    `
}

//12
function mostrarResto5() {
    let numeros = []
    for (let i = 1000; i <= 2000; i++) {
        if (i % 11 === 5) numeros.push(i)
    }
    
    document.getElementById("resultado12").innerHTML = `
        <div> 1000-2000 ÷11 resto 5: <strong>${numeros.length}</strong> números</div>
        <div style='font-family: monospace; background: #ecf0f1; padding: 15px; border-radius: 8px; max-height: 120px; overflow-y: auto; white-space: nowrap;'>
            ${numeros.join(' ')}
        </div>
    `
}

//13
let numerosGlobais = []
let contadorGlobal = 0

function processarNumero() {
    let numero = parseInt(document.getElementById("numeroInput").value)
    
    if (isNaN(numero)) {
        document.getElementById("resultado13").innerHTML = "<span style='color: red;'> Número inválido!</span>"
        return
    }
    
    if (numero === 0) {
        if (contadorGlobal === 0) {
            document.getElementById("resultado13").innerHTML = "<span style='color: orange;'>ℹ Insira números primeiro!</span>"
            return
        }
        let maior = Math.max(...numerosGlobais)
        let menor = Math.min(...numerosGlobais)
        document.getElementById("resultado13").innerHTML = `
            <div style='color: #27ae60; font-size: 1.3em;'>FINALIZADO!</div>
            <div>Total: <strong>${contadorGlobal}</strong> números</div>
            <div> Maior: <strong>${maior}</strong></div>
            <div> Menor: <strong>${menor}</strong></div>
        `
        return
    }
    
    numerosGlobais.push(numero)
    contadorGlobal++
    document.getElementById("numeroInput").value = ""
    document.getElementById("resultado13").innerHTML = `
        <div style='color: #3498db;'> ${numero} (#${contadorGlobal})</div>
    `
}

function resetNumeros() {
    numerosGlobais = []
    contadorGlobal = 0
    document.getElementById("numeroInput").value = ""
    document.getElementById("resultado13").innerHTML = "<span style='color: green;'> Resetado!</span>"
}

//14
function calcularBonus() {
    let nome = document.getElementById("nomeCliente14").value
    let compras = parseFloat(document.getElementById("compras14").value)
    
    if (!nome || isNaN(compras) || compras < 0) {
        document.getElementById("resultado14").innerHTML = "<span style='color: red;'>Nome e compras válidos!</span>"
        return
    }
    
    let percentual = compras < 1000 ? 0.10 : 0.15
    let bonus = compras * percentual
    let emoji = compras < 1000 ? "🥉" : "🥈"
    
    document.getElementById("resultado14").innerHTML = `
        <div><strong>${nome}</strong></div>
        <div>Compras: R$ ${compras.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</div>
        <div style='color: #27ae60; font-size: 1.4em;'>
             ${emoji} Bônus <strong>${(percentual*100).toFixed(0)}%</strong>: 
            <strong>R$ ${bonus.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</strong>
        </div>
    `
}

//15
let idades15 = [] 

function adicionarIdade() {
    let idade = parseInt(document.getElementById("idade15").value)
    
    if (isNaN(idade) || idade < 0 || idade > 120) {
        document.getElementById("resultado15").innerHTML = "<span style='color: red;'> Idade 0-120!</span>"
        return
    }
    
    idades15.push(idade)
    document.getElementById("idade15").value = ""
    
    let maiores = idades15.filter(i => i >= 18).length
    document.getElementById("resultado15").innerHTML = `
        <div style='color: #3498db;'>Pessoa ${idades15.length}/10 (idade: ${idade})</div>
        <div> Maiores 18: <strong>${maiores}</strong></div>
        ${idades15.length === 10 ? 
            `<div style='color: #27ae60; font-size: 1.3em; padding-top: 10px;'>
               FINALIZADO: <strong>${maiores}/10</strong> maiores de idade!
            </div>` : 
            `<div style='color: orange;'>Faltam ${10-idades15.length} pessoas</div>`
        }
    `
}
function finalizarIdades() {
    if (idades15.length !== 10) {
        document.getElementById("resultado15").innerHTML = 
            `<span style='color: orange;'>ℹCadastre ${10-idades15.length} pessoas!</span>`
        return
    }}
    
    let maiores = idades15.filter(i => i >= 18).length
    document.getElementById("resultado15").innerHTML = `
        <div style='color: #27ae60; font-size: 1.4em;'> RESULTADO FINAL</div>
        <div> Total analisado: <strong>10 pessoas</strong></div>
        <div style='font-size: 2em; color: #db1b06;'> <strong>${maiores}</strong></div>
        <div>Pessoas ≥ 18 anos</div>
    `


//16
let pessoas16 = []  

function adicionarPessoa() {
    let idade = parseInt(document.getElementById("idade16").value)
    let altura = parseFloat(document.getElementById("altura16").value)
    let peso = parseFloat(document.getElementById("peso16").value)
    
    if (isNaN(idade) || isNaN(altura) || isNaN(peso) || 
        idade < 0 || altura < 0.5 || altura > 2.5 || peso < 20 || peso > 300) {
        document.getElementById("resultado16").innerHTML = "<span style='color: red;'> Dados fora do intervalo!</span>"
        return
    }
    
    pessoas16.push({idade, altura, peso})
    document.getElementById("idade16").value = ""
    document.getElementById("altura16").value = ""
    document.getElementById("peso16").value = ""
    
    document.getElementById("resultado16").innerHTML = `
        <div style='color: #3498db;'> Pessoa ${pessoas16.length}/25</div>
        <div>${idade} anos |  ${altura}m |  ${peso}kg</div>
        ${pessoas16.length === 25 ? "<div style='color: orange;'> Clique FINALIZAR!</div>" : ""}
    `
}

function calcularEstatisticas() {
    if (pessoas16.length !== 25) {
        document.getElementById("resultado16").innerHTML = 
            `<span style='color: orange;'>ℹ Cadastre ${25-pessoas16.length} pessoas!</span>`
        return
    }
    
    let maiores50 = pessoas16.filter(p => p.idade > 50).length
    let jovens = pessoas16.filter(p => p.idade >= 10 && p.idade <= 20)
    let mediaAltura = jovens.length > 0 ? 
        jovens.reduce((sum, p) => sum + p.altura, 0) / jovens.length : 0
    
    // 3. % peso < 40kg
    let magros = pessoas16.filter(p => p.peso < 40).length
    let percentualMagros = ((magros / 25) * 100).toFixed(1)
    
    document.getElementById("resultado16").innerHTML = `
        <div style='color: #27ae60; font-size: 1.4em;'>ESTATÍSTICAS FINAIS (25 pessoas)</div>
        <div>> 50 anos: <strong>${maiores50}</strong> pessoas</div>
        <div> Média altura 10-20 anos: <strong>${mediaAltura.toFixed(2)}m</strong> 
            (${jovens.length} pessoas)</div>
        <div> % peso < 40kg: <strong>${percentualMagros}%</strong> 
            (${magros} pessoas)</div>
    `
}