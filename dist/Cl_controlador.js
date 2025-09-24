export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    procesarProducto() {
        this.modelo.procesarProducto(this.vista.procesarProducto());
        this.vista.reportarCliente({
            finalRemanenteF : this.modelo.finalRemanenteF(),
               finalRemanenteC : this.modelo.finalRemanenteC(),
           totalFactura : this.modelo.totalFactura(),
        });
    }
}