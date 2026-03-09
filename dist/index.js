"use strict";
// type GeneroEmpleado= 'M'| 'F';
Object.defineProperty(exports, "__esModule", { value: true });
// class empleado{
//     nombre: string;
//     genero: GeneroEmpleado;
//     edad: number;
//     numeroDeEmpleado: number
//     constructor(nombre: string, genero: GeneroEmpleado, edad: number, numeroDeEmpleado: number){
//         this.ValidarDatos(nombre, genero, edad, numeroDeEmpleado)
//         this.nombre=nombre;
//         this.genero=genero;
//         this.edad=edad;
//         this.numeroDeEmpleado=numeroDeEmpleado
//     }
//      ValidarDatos(nombre: string, genero: GeneroEmpleado, edad: number, numeroDeEmpleado: number){
//         if (nombre.trim().length < 3)
//             throw new Error("El nombre debe tener al menos 3 caracteres");
//     if (genero !== "M" && genero !== "F")
//       throw new Error("El genero solo puede ser M o F");
//     if (edad < 18)
//       throw new Error("El empleado debe ser mayor de edad");
//     if (numeroDeEmpleado < 100)
//       throw new Error("El numero de empleado debe ser mayor a 1000000");
//   }
//   trabajar(): string{
//     return "Trabaja 8 horas al dia"
//   }
// }
// const empleado1 = new empleado("Jennifer","F",25, 1234);
// empleado1.trabajar();
// // Empleado tiempo completo
// class EmpleadoTiempoCompleto extends empleado{
//     salarioBase: number;
//     constructor(nombre: string, genero: GeneroEmpleado, edad: number, numeroDeEmpleado: number, salarioBase: number){
//         super(nombre,genero,edad,numeroDeEmpleado);
//         this.salarioBase=salarioBase
//     }
//     calcularSalario():Number{
//         return this.salarioBase
//     }
// }
// const empleado2= new EmpleadoTiempoCompleto("Diana", 'F', 20, 342145, 100);
// empleado2.calcularSalario
// // Empleado por horas
// class EmpleadoPorHoras extends empleado{
//     horasTrabajadas: number;
//     tarifaPorHora:number;
//     constructor(nombre: string, genero: GeneroEmpleado, edad: number, numeroDeEmpleado: number, horasTrabajadas: number,tarifaPorHora:number ){
//      super(nombre,genero,edad,numeroDeEmpleado);
//      this.horasTrabajadas=horasTrabajadas;
//      this.tarifaPorHora=tarifaPorHora;   
//     }
//     calcularSalario(): void {
//         console.log(
//          this.horasTrabajadas * this.tarifaPorHora);
//     }
// }
// const empleado3 = new EmpleadoPorHoras("Diana", 'F', 20, 342145, 20,2.5,);
// empleado3.calcularSalario();
class CuentaBancaria {
    constructor(titular, saldo) {
        if (saldo < 0) {
            throw new Error("El saldo no puede ser negativo");
        }
        this.titular = titular;
        this.saldo = saldo;
    }
    depositar(monto) {
        if (monto <= 0) {
            console.log("El monto debe ser mayor que 0");
            return;
        }
        this.saldo += monto;
        console.log("Depósito realizado. Saldo actual:", this.saldo);
    }
    retirar(monto) {
        if (monto <= 0) {
            console.log("El monto debe ser mayor que 0");
            return;
        }
        if (this.saldo - monto < 0) {
            console.log("No se puede retirar. Saldo insuficiente.");
            return;
        }
        this.saldo -= monto;
        console.log("Retiro realizado. Saldo actual:", this.saldo);
    }
}
class CuentaAhorro extends CuentaBancaria {
}
class CuentaCorriente extends CuentaBancaria {
}
const cuenta1 = new CuentaAhorro("Diana", 500);
cuenta1.depositar(200);
cuenta1.retirar(100);
//# sourceMappingURL=index.js.map