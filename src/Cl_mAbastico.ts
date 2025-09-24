import Cl_mCliente from "./Cl_mCliente";

export default class Cl_mAbastico {
  private acKgFruta: number;
  private acKgCarne: number;
  private acSubTotal: number;
  private stockfruta: number;
  private stockcarne: number;

  constructor(stockfruta = 20, stockcarne = 10) {
    this.acKgFruta = 0;
    this.acKgCarne = 0;
    this.acSubTotal = 0;
    this.stockfruta = stockfruta;
    this.stockcarne = stockcarne;
  }

  procesarProducto(c: Cl_mCliente): void {
   const montoPagar = c.montoPagar();

  if (c.producto === 1) {
    if (this.acKgFruta + c.cantidad > this.stockfruta) {
      alert("No hay suficiente stock de frutas");
      return;
    }
    this.acKgFruta += c.cantidad;
  } else if (c.producto === 2) {
    if (this.acKgCarne + c.cantidad > this.stockcarne) {
      alert("No hay suficiente stock de carne");
      return;
    }
    this.acKgCarne += c.cantidad;
  }

  this.acSubTotal += c.montoPagar();
}


  finalRemanenteF(): number {
    return this.stockfruta - this.acKgFruta;
  }

  finalRemanenteC(): number {
    return this.stockcarne - this.acKgCarne;
  }

  subTotalF(): number {
    return this.acSubTotal;
  }

  iva(): number {
    return this.acSubTotal * 0.16;
  }

  totalFactura(): number {
    return this.iva() + this.acSubTotal;
  }
}
