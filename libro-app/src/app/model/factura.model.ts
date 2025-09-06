import { Cliente } from "./cliente.model";

export interface Factura{
    idFactura: number;
    numFactura: string;
    fecha: Date;
    totalNeto:Number;
    iva: number;
    total: number;
    cliente: Cliente;
}

