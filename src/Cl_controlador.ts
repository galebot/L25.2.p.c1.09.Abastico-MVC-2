import Cl_mAbastico from "./Cl_mAbastico.js";
import Cl_vAbastico from "./Cl_vAbastico.js";

export default class Cl_controlador {
  public modelo: Cl_mAbastico;
  public vista: Cl_vAbastico;
  constructor(modelo: Cl_mAbastico, vista: Cl_vAbastico) {
    this.modelo = modelo;
    this.vista = vista;
  }
  procesarProducto() {
    this.modelo.procesarProducto(this.vista.procesarProducto());
    this.vista.reportarCliente({
       finalRemanenteF: this.modelo.finalRemanenteF(),
      finalRemanenteC: this.modelo.finalRemanenteC(),
      totalFactura: this.modelo.totalFactura(), 

    });
  }
}