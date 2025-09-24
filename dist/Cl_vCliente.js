export default class Cl_vCliente {
    constructor() {
        this.controlador = null;
        this.inNombre = document.getElementById("clienteForm_inNombre");
        this.inProducto = document.getElementById("clienteForm_inProducto");
        this.inCantidad = document.getElementById("clienteForm_inCantidad");
        this.btProcesar = document.getElementById("clienteForm_btProcesar");
        // Validar que los elementos existen
        if (!this.inNombre || !this.inProducto || !this.inCantidad || !this.btProcesar)
                  throw new Error("Elementos del DOM no encontrados");
        this.btProcesar.onclick = () => {
            if (!this.controlador)
                throw new Error("No hay controlador");
            this.controlador.procesarProducto();
        };
    }
    get nombre() {
        if (!this.inNombre)
            throw new Error("Elemento inNombre no encontrado");
        return this.inNombre.value;
    }
    get producto() {
        if (!this.inProducto)
            throw new Error("Elemento inProducto no encontrado");
        return +this.inProducto.value;
    }
    get cantidad() {
        if (!this.inCantidad)
            throw new Error("Elemento inCantidad no encontrado");
        return +this.inCantidad.value;
    }
}