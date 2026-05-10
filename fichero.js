// Definicion de variables
let botonGuardar = document.querySelector("#boton-guardar");
let inputNombre = document.querySelector("#input-nombre");
let inputApellido = document.querySelector("#input-apellido");
let inputCorreo = document.querySelector("#input-correo");
let selectDepartamento = document.querySelector("#select-departamento");
let listaTrabajadores = document.querySelector("#lista-trabajadores");
let mensajeLista = document.querySelector("#mensaje-lista");

let contadorIT = document.querySelector("#contador-it");
let contadorMarketing = document.querySelector("#contador-marketing");
let contadorVentas = document.querySelector("#contador-ventas");
let contadorAdministracion = document.querySelector("#contador-administracion");

let totalIT = 0;
let totalMarketing = 0;
let totalVentas = 0;
let totalAdministracion = 0;

botonGuardar.addEventListener("click", () => {
  let nombre = inputNombre.value;
  let apellido = inputApellido.value;
  let correo = inputCorreo.value;
  let departamento = selectDepartamento.value;

  if (nombre != "" && apellido != "" && correo != "" && departamento != "") {
    mensajeLista.innerText = "";

    // Creamos el nodo li para introducirlo en la lista
    let trabajador = document.createElement("li");
    trabajador.classList.add("list-group-item");

    trabajador.innerText = nombre + " " + apellido + " - " + departamento + " - " + correo;
    listaTrabajadores.appendChild(trabajador);

    // Actualizamos el resumen de departamentos
    if (departamento == "IT") {
      totalIT++;
      contadorIT.innerText = totalIT;
    } else if (departamento == "Marketing") {
      totalMarketing++;
      contadorMarketing.innerText = totalMarketing;
    } else if (departamento == "Ventas") {
      totalVentas++;
      contadorVentas.innerText = totalVentas;
    } else if (departamento == "Administracion") {
      totalAdministracion++;
      contadorAdministracion.innerText = totalAdministracion;
    }

    // Limpiamos los campos del formulario
    inputNombre.value = "";
    inputApellido.value = "";
    inputCorreo.value = "";
    selectDepartamento.value = "";
  } else {
    alert("Los datos no estan completos");
  }
});
