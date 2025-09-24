import Cl_vCliente from "./Cl_vCliente.js";
import Cl_mCliente from "./Cl_mCliente.js";

export default class Cl_vAbastico {
    constructor() {
        this._controlador = null;
        this.mCliente = null;
        this.salida = document.getElementById("mainForm_salida");
        if (!this.salida)
            throw new Error("Elemento salida no encontrado");
        this.vCliente = new Cl_vCliente();
    }

    set controlador(controlador) {
        this._controlador = controlador;
        this.vCliente.controlador = controlador;
    }

    get controlador() {
        return this._controlador;
    }

    procesarProducto() {
        this.mCliente = new Cl_mCliente({
            nombre: this.vCliente.nombre,
            producto: this.vCliente.producto,
            cantidad: this.vCliente.cantidad,
        });
        return this.mCliente;
    }

    reportarCliente({ finalRemanenteF = 0, finalRemanenteC = 0, totalFactura = 0 }) {
        if (!this.mCliente) {
            this.salida.innerHTML += `<p>No hay cliente procesado para reportar.</p>`;
            return;
        }

        const nombre = this.mCliente.nombre;
        const montoPagar = this.mCliente.montoPagar();

        this.salida.innerHTML += `
            <br><br>Nombre: ${nombre}
            <br>Monto a pagar: Bs ${montoPagar}
            <br>Final remanente frutas: ${finalRemanenteF}
            <br>Final remanente carne: ${finalRemanenteC}
            <br><br>Total cobrado por el abasto: Bs ${totalFactura}
        `;
    }
}
