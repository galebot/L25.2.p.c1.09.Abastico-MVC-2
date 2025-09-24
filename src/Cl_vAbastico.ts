import Cl_vCliente from "./Cl_vCliente.js";
import Cl_mCliente from "./Cl_mCliente.js";
import Cl_controlador from "./Cl_controlador.js";

// Define una interfaz para el controlador
export default class Cl_vAbastico {
  private _controlador: Cl_controlador | null = null;
  private salida: HTMLElement;
  private vCliente: Cl_vCliente;
  private mCliente: Cl_mCliente | null = null;

  constructor() {
    this.salida = document.getElementById("mainForm_salida") as HTMLElement;
    if (!this.salida) throw new Error("Elemento salida no encontrado");
    this.vCliente = new Cl_vCliente();
  }

  set controlador(controlador: Cl_controlador | null) {
    this._controlador = controlador;
    this.vCliente.controlador = controlador;
  }

  get controlador(): Cl_controlador | null {
    return this._controlador;
  }

 procesarProducto(): Cl_mCliente {
        this.mCliente = new Cl_mCliente({
            nombre: this.vCliente.nombre,
            producto: this.vCliente.producto,
            cantidad: this.vCliente.cantidad,
        });
        return this.mCliente;
    }
  reportarCliente({
  finalRemanenteF = 0,
    finalRemanenteC = 0,
    totalFactura = 0,
  }): void {
    if (!this.mCliente) {
      this.salida.innerHTML += `<p>No hay cliente procesado para reportar.</p>`;
      return;
    }

    const nombre = this.mCliente.nombre;
    const montoPagar = this.mCliente.montoPagar();

    this.salida.innerHTML += `
   <br><br>Nombre: ${nombre}
      <br>Monto a pagar: Bs ${montoPagar}
      
      <br><br>Final remanente frutas: ${finalRemanenteF}
      <br>Final remanente carne: ${finalRemanenteC}
      <br>Total cobrado por abasto: ${totalFactura}
    `;
  }
}