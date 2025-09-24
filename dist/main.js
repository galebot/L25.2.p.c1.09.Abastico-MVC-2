/**16. ABASTICO
El abasto vende 2 productos (1: frutas, 2: carne), de los cuales se conoce: kgs disponible y
precio por kg. Al llegar los clientes sólo pueden comprar 1 o 2 productos, indicando su nombre y
la cantidad a comprar. Se desea procesar la información de productos y de varios clientes,
determinando lo siguiente: a) monto a pagar por cada cliente, b) total cobrado por el abasto, c)
disponibilidad final remanente de los productos en el abasto.
En la entrevista con el encargado se determinó que habiendo 20 kgs de frutas a $2 c/u, y
10 kgs de carne a $5 cada kg, y llegando Ana a comprar 3 kg de frutas y 1 de carne, Eva 4 kgs
de carne, Leo 3 kgs de frutas y 2 de carne, y Ray 8 kgs de frutas, la salida sería como sigue:
Ana debe pagar $11
Eva debe pagar $20
Leo debe pagar $16
Ray debe pagar $16
Total cobrado: $78
Quedan 6 kgs de frutas
Quedan 3 kgs de carne*/

import Cl_vAbastico from "./Cl_vAbastico.js";
import Cl_mAbastico from "./Cl_mAbastico.js";
import Cl_controlador from "./Cl_controlador.js";
export default class main {
    constructor() {
        let vista = new Cl_vAbastico();
        let modelo = new Cl_mAbastico();
        let controlador = new Cl_controlador(modelo, vista);
        vista.controlador = controlador;
    }
}