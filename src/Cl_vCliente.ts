import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vCliente {
  public controlador: Cl_controlador | null = null;
  private inNombre: HTMLInputElement;
  private inProducto: HTMLInputElement;
  private inCantidad: HTMLInputElement;
  public btProcesar: HTMLElement;

  constructor() {
    this.inNombre = document.getElementById(
      "clienteForm_inNombre"
    ) as HTMLInputElement;
    this.inProducto = document.getElementById(
      "clienteForm_inProducto"
    ) as HTMLInputElement;
    this.inCantidad = document.getElementById(
        "clienteForm_inCantidad"
      ) as HTMLInputElement;
    this.btProcesar = document.getElementById(
      "clienteForm_btProcesar"
    ) as HTMLElement;

    // Validar que los elementos existen
    if (!this.inNombre || !this.inProducto ||  !this.inCantidad || !this.btProcesar)
      throw new Error("Elementos del DOM no encontrados");
    this.btProcesar.onclick = () => {
      if (!this.controlador) throw new Error("No hay controlador");
      this.controlador.procesarProducto();
    };
  }


  get nombre(): string {
    if (!this.inNombre) throw new Error("Elemento inNombre no encontrado");
    return this.inNombre.value;
  }
  get producto(): number {
    if (!this.inProducto) throw new Error("Elemento inProducto no encontrado");
    return +this.inProducto.value;

  }
  get cantidad(): number {
    if (!this.inCantidad) throw new Error("Elemento inCantidad no encontrado");
    return +this.inCantidad.value;
}
}