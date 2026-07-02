// let numero1B =false;
// let numero2B=false;
// let operadorB = false;
// let igualB = false;
let estado= 0;
let n1;
let n2;
let ope;
let igual;
let resultado;  
let valor;
let mensaje;
function queIngrese(btn){
     valor = btn.innerText;
    const esNumero = !isNaN(valor);
    const esOperador = ["+","-","/","*"].includes(valor);
    const esIgual = valor ==="=";

    switch(estado){
        case 0:
            if(n1 === undefined && esNumero){
                n1 = parseInt(valor);
                document.getElementById("resultado").value=valor;
            }else if( esNumero){
                n1 = n1 * 10 + parseInt(valor);
                document.getElementById("resultado").value+=valor;
            }else if( esOperador ){
                ope = valor;
                document.getElementById("resultado").value += valor;
                estado =1;
            }else{
                alert("Error, primero ingresa un numero y despues el operador (+,-, * /")
            }

        break;
        case 1:
            if(n2 === undefined && esNumero){
                n2 = parseInt(valor);
                document.getElementById("resultado").value +=valor;
            }else if( esNumero){
                n2 = n2 * 10 + parseInt(valor);
                document.getElementById("resultado").value +=valor;
            }else if( esIgual){
                estado =2;
            }else{
                alert("Error, ingresa el segundo numero y despues el operador =")
            }
        break ;
        case 2:
            operacion()

        break;
    }
    
   
}

function operacion(){
    if( ope == "/"){
        if(n2 ==0){
            alert("No se puede realizar una division por cero");
            return;
        }else{
             resultado = n1 / n2;
        }
    }else if( ope == "+"){
         resultado = n1 + n2;
    }else if(ope == "-"){
         resultado = n1 -n2;
    }else if(ope == "*"){
        resultado = n1 * n2;
    }
    
    document.getElementById("resultado").value =n1+" "+ope +" "+n2+" = "+resultado;
}
function limpiar(){
    ope="";
    resultado=0;
    n1=0;
    n1=0;
    estado=0;
    document.getElementById("resultado").value="";
}