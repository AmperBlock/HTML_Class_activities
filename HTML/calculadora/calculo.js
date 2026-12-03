let visor=document.getElementById("visor");
let historico=document.getElementById("historico");
let blimpar=document.getElementById("limpar");
let igual=document.getElementById("igual");

let botoesnumero=document.querySelectorAll(".numero");
let botoesoperador=document.querySelectorAll(".operador");

let simbolooperador="";
let primeironum=null;
let operador=null;
let novonumero=true;

let bapagar=document.getElementById("apagar");
let bmudar=document.getElementById("mudar");
let teclasnumero="0123456789.";
let simbolos={"+":"+","-":"-","*":"×","/":"÷"};

function lerteclado(evento){
    let tecla=evento.key;
    if (teclasnumero.includes(tecla)){
        digitar(tecla);
    }else if (tecla===","){
        digitar(".");
    }else if(simbolos[tecla]!==undefined){
        escolheroperador(tecla,simbolos[tecla]);
    }else if(tecla==="Enter"||tecla==="="){
        calcular();
    }else if (tecla==="Backspace"){
        apagar();
    }else if(tecla==="Escape"){
        limpar();
    }else if (tecla==="l"){
        mudar()
    }
}
document.addEventListener("keydown",lerteclado);

function digitar(valor){

    if (valor==="."&& !novonumero && visor.value.includes(".")){
        return;
    }
    if (novonumero){
        if(valor==="."){
            visor.value="0.";
        }
        else{
            visor.value=valor;
        }
        novonumero=false;

    }


    else{
        visor.value+=valor;
        console.log(valor)
    }
}

//---------------------Operador---//
for(let botao of botoesnumero){
    botao.addEventListener("click",function(){
        digitar(botao.value);
    })
}



for (let botao of botoesoperador){
    botao.addEventListener("click",function(){
        escolheroperador(botao.dataset.op,botao.value);
    });
}
igual.addEventListener("click",calcular);
blimpar.addEventListener("click",limpar);
bapagar.addEventListener("click",apagar);
bmudar.addEventListener("click",mudar);


function escolheroperador(op,simbolo){
    if(operador!==null&&!novonumero){
        calcular(true);
    }
    primeironum=Number(visor.value);
    operador=op;
    simbolooperador=simbolo;
    novonumero=true;

    historico.textContent=primeironum+" "+simbolooperador;

}
function limpar(){
    visor.value="0";
    primeironum=null;
    operador=null;
    novonumero=true;
}
function apagar(){
    if (novonumero){
        return;
    }

    visor.value=visor.value.slice(0,-1);

    if(visor.value===""||visor.value==="-"){
        visor.value="0";
        novonumero=true;
    }
}
function mudar(){
    if (visor.value==="0"||visor.value==="erro"){
        return;
    }
    if (visor.value.startsWith("-")){
        visor.value=visor.value.slice(1);
    }else{
        visor.value="-"+visor.value;
    }

}

function calcular(continuando){
    if(operador===null){
        return;
    }
    let segundonumero=Number(visor.value);
    let resultado;

    switch(operador){
        case"+":
        resultado=primeironum + segundonumero;
        break;

        case"-":
        resultado=primeironum - segundonumero;
        break;

        case"*":
        resultado=primeironum * segundonumero;
        break;
            
        case"/":
            if (segundonumero===0){
                visor.value="erro";
                operador=null;
                novonumero=true;
                return;
            }
        resultado=primeironum / segundonumero;
        break;

    }
    if (continuando!==true){
        historico.textContent = primeironum + " " + simbolooperador + " " + segundonumero + " =";
    }
    visor.value = Number(resultado.toFixed(8));
    operador = null;
    novonumero = true;

}
