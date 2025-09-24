export default class Cl_mCliente {
 constructor({nombre = "", producto = 1, cantidad = 0}) {
    this._nombre = "";
    this._producto = 1;
this._cantidad = 0;
  this.nombre = nombre;
    this.producto = producto;
this.cantidad = cantidad;
 }
  set nombre(n) {
    this._nombre = n;
  }
  get nombre(){
    return this._nombre;
  }
    set producto(p) {
    this._producto = p;
  }
      get producto() {
   return this._producto;
  }
  
set cantidad(c) {
    this._cantidad = +c;
  }
  get cantidad(){
    return this._cantidad;
  }

  montoPagar() {
    switch (this.producto) {
      case 1: return this._cantidad * 2;
      case 2:  return this._cantidad * 5;
     
      default:

        return 0;
    }
  }}