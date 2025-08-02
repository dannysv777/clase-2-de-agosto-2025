let sueldo=0, aumento, nuevoSueldo, acumulador=0,i=0, n=0;


while(sueldo!=-1){
    sueldo=Number(prompt("Ingrese el sueldo"));

    if((sueldo>=0) && (sueldo<1000)){
        aumento=sueldo*0.15;
        nuevoSueldo=sueldo+aumento;
        acumulador=acumulador+nuevoSueldo;
        i++;
        alert("El aumento es del 15% Q"+aumento," el sueldo es Q"+nuevoSueldo);

    }else if (sueldo>=1000){
        aumento=sueldo*0.12;
        nuevoSueldo=sueldo+aumento;
        acumulador=acumulador+nuevoSueldo;
        i++;
        alert("El aumento es del 12% Q"+aumento," el sueldo es Q"+nuevoSueldo);

    }else{
        if(sueldo==1){
            alert("Orale");
        }else{
        alert("Revise el monto");
        n++
    }
}
}
document.getElementById("respuesta").innerHTML="La suma de los nuevos sueldos es: "+acumulador;
document.getElementById("contador").innerHTML="se ingresaron "+i+" sueldos";
document.getElementById("noValido").innerHTML="se ingresaron "+n+ " no validos";        
