const descripcion = document.getElementById("descripcion");
const monto = document.getElementById("monto");
const categoria = document.getElementById("categoria");
const btnAgregar = document.getElementById("btnAgregar");
const form = document.getElementById("formulario")
const selectorHoy = document.querySelector(".gastos-hoy");
const selectorMes = document.querySelector(".gastos-mes");
const selectorCategoria = document.querySelector(".gastos-categoria");
const selectorIndividuales = document.querySelector(".gastos-individuales");
const btnEliminarDatos = document.getElementById("EliminarH");
const gastosRecuperados = localStorage.getItem("RegistroGastos");
let gastos = gastosRecuperados ? JSON.parse(gastosRecuperados) : []; //Si gastosRecuperados existe, conviértelo a un arreglo con JSON.parse(). Si no existe, crea un arreglo vacío []
const lblDia = document.getElementById("lblDia");
const lblMes = document.getElementById("lblMes");
const lblComida = document.getElementById("lblComida");
const lblTrans = document.getElementById("lblTranspo");
const lblEntre = document.getElementById("lblEntrete");
const lblServ = document.getElementById("lblServicios");
const lblOtros = document.getElementById("lblOtros");


form.addEventListener("submit", function(e){
    e.preventDefault();
    const fecha = new Date();
    if(descripcion.value.trim() !== "" && Number(monto.value)>0){
        const gasto = {
            descripcion: descripcion.value ,
            monto: Number(monto.value), 
            categoria: categoria.value, 
            fecha: fecha.toISOString().slice(0, 10)
        }
        gastos.push(gasto);
    }
    limpiarFormulario()
    localStorage.setItem("RegistroGastos", JSON.stringify(gastos));
    lblDia.textContent = "Monto actual: $"+gastadoHoy();
    lblMes.textContent = "Monto actual: $"+gastadoMes();
    validarCategoria();
});
//funcion para limpiar formulario
function limpiarFormulario() {
    document.getElementById("formulario").reset();
}
btnEliminarDatos.addEventListener("click",function(e){
    eliminarTodos();
    gastos = [];
});
function eliminarTodos(){
    localStorage.clear();
}

function gastadoHoy(){
    let gastosHoy = 0
    let diaHoy = new Date().toISOString().slice(0,10);
    for(let i = 0; i<gastos.length; i++){
        if(gastos[i].fecha === diaHoy){
            gastosHoy += gastos[i].monto;
        }
    }
    return gastosHoy;
}
function gastadoMes(){
    let gastadoMes = 0;
    for(let i = 0; i<gastos.length; i++){
        gastadoMes += gastos[i].monto;
    }
    return gastadoMes;
}

function validarCategoria(){
    for(let i= 0; i<gastos.length; i++){
        switch (gastos[i].categoria){
            case "1":
                //comida
                let totalComida = 0;
                totalComida+=gastos[i].monto;
                lblComida.textContent = "Gastado en Comida: $" + totalComida;
            break;
            case "2":
                //comida
                let totalTrans = 0;
                totalTrans+=gastos[i].monto;
                lblTrans.textContent = "Gastado en Transporte: $" + totalTrans;
            break;
            case "3":
                //comida
                let totalEntre = 0;
                totalEntre+=gastos[i].monto;
                lblEntre.textContent = "Gastado en Entretenimiento: $" + totalEntre;
            break;
            case "4":
                //comida
                let totalServ = 0;
                totalServ+=gastos[i].monto;
                lblServ.textContent = "Gastado en Servicios: $" + totalServ;
            break;
            case "5":
                let totalOtros = 0;
                totalOtros+=gastos[i].monto;
                lblOtros.textContent = "Gastado en Otros: $"+totalOtros;
            break;
        }
    }  
}

function imprimirGastos(){
    
}

















