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
const gastos = [];

form.addEventListener("click", function(e){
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

});
//funcion para limpiar formulario
function limpiarFormulario() {
    document.getElementById("formulario").reset();
}
btnEliminarDatos.addEventListener("click",function(e){
    eliminarTodos();
});
function eliminarTodos(){
    localStorage.clear();
}












