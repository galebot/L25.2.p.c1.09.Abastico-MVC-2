export default class Cl_mCliente {
  private _nombre: string = "";
  private _producto : number = 1;
private _cantidad: number = 0;
  constructor({nombre = "", producto = 1, cantidad = 0}) {
    this.nombre = nombre;
    this.producto = producto;
this.cantidad = cantidad;
  }
  set nombre(n: string) {
    this._nombre = n;
  }
  get nombre(): string {
    return this._nombre;
  }
    set producto(p: number ) {
    this._producto = p;
  }
      get producto(): number  {
   return this._producto;
  }
  
set cantidad(c: number) {
    this._cantidad = +c;
  }
  get cantidad(): number {
    return this._cantidad;
  }

  montoPagar(): number {
    switch (this.producto) {
      case 1: return this._cantidad * 2;
      case 2:  return this._cantidad * 5;
     
      default:

        return 0;
    }
  }}