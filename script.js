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
    //Se obtiene la referencia de la etiqueta y se almacena el valor que esta dentro de la etiqueta
     valor = btn.innerText;
    //Se valida que sea numero
    const esNumero = !isNaN(valor); 
    // Si no lo es, si es alguno de los operadores para realizar operacion
    const esOperador = ["+","-","/","*"].includes(valor);
    //O si es simbolo de igual
    const esIgual = valor ==="=";

    switch(estado){
        //Trate de realizar un AFD para con acada iteracion del boton ver que se ingresa, primero se espera obtener un numero
        //despeues el operador para hacer la operacion, despues de ello el segundo numero y finalmente que se presione el simbolo de igual
        
        case 0:
            //Si esta indefinido quiere decir que no tiene nada, no es null, es que solo la variable esta creada y se aplica la validacion
            //si es numero se parse y se almacena, si no se muestra el mensaje
            if(n1 === undefined && esNumero){
                n1 = parseInt(valor);
                document.getElementById("resultado").value=valor;

            }else if( esNumero){
                //Nuevamente se valida que sea numero y se aplica la siguiente operacion para ir almacenando los digitos
                n1 = n1 * 10 + parseInt(valor);
                document.getElementById("resultado").value+=valor;
            }else if( esOperador ){
                //Ahora si es operador se almacena en la variable para despues usarla y saber que operador es y se cambia al estado 1 para recibir el segundo numero
                ope = valor;
                document.getElementById("resultado").value += valor;
                estado =1;
            }else{
                alert("Error, primero ingresa un numero y despues el operador (+,-, * /")
            }

        break;
        case 1:
            //Se aplica la misma logica para recibir el segundo numero, solo que en lugar de esperar el siguiente operador se espera 
            //que se presione el boton de = para obtener el resultado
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
    //Al tener las variables globales se pueden usar en otro metodo que verifique que operador se ingreso 
    // y realizar la operacion entre los dos numeros, se valida que operador fue el ingresado, unicamente si es /
    //para dividir se verifica que el segundo numero no sea cero ya que dividir un numero entre cero generaría un error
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
//Metodo para limpiar las variables, el input, resultado y volver al estado inicial
function limpiar(){
    ope="";
    resultado=0;
    n1=0;
    n1=0;
    estado=0;
    document.getElementById("resultado").value="";
}