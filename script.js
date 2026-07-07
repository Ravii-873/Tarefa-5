const a = document.getElementById("a");
const b = document.getElementById("b");
const op = document.getElementById("operator_selector");
const submit = document.getElementById("submit");
const txtOperation = document.getElementById("formated_operation");
const txtAnswer = document.getElementById("answer");


function calculates (valA, valB, operation) {
    if(operation === "addit"){
        return valA + valB;
    }else if(operation === "subt"){
        return valA - valB;
    }else if(operation === "mult"){
        return valA * valB;
    }else if(operation === "divis"){
        if(valB !== 0)
            return valA / valB;
        else if(valA === 0 && valB === 0)
            return "Indeterminado";
        else
            return "Erro: Divisão por zero.";
    }else{
        console.error("Operação inválida");
        return null;
    }
}

const answer = submit.addEventListener("click", () => {
    const valA = parseFloat(a.value);
    const valB = parseFloat(b.value);
    const operation = op.value;

    if(isNaN(valA) || isNaN(valB)){
        txtOperation.innerHTML = "<span>Insira números...</span>";
        txtAnswer.innerText = "Nos dois campos!";
        return;
    }

    const result = calculates(valA, valB, operation);

    const symbols = { addit: "+", subt: "-", mult: "*", divis: "/" };
    txtOperation.innerHTML = `<span>${valA} ${symbols[operation]} ${valB}</span>`;
    txtAnswer.innerText = `= ${result}`;
});

console.log(answer);