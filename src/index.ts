// type GeneroEmpleado= 'M'| 'F';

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



class CuentaBancaria{
    titular: string;
    saldo: number;

    constructor(titular: string, saldo: number){
        if(saldo < 0){
            throw new Error("El saldo no puede ser negativo");
        }

        this.titular = titular;
        this.saldo = saldo;
    }

    depositar(monto:number):void{
        if(monto <= 0){
            console.log("Monto inválido");
            return;
        }

        this.saldo += monto;
        console.log("Depósito realizado. Saldo:", this.saldo);
    }

    retirar(monto:number):void{
        if(this.saldo - monto < 0){
            console.log("No se permite saldo negativo");
            return;
        }

        this.saldo -= monto;
        console.log("Retiro realizado. Saldo:", this.saldo);
    }
}

class CuentaAhorro extends CuentaBancaria{

    constructor(titular:string, saldo:number){
        super(titular,saldo);
    }

}

class CuentaCorriente extends CuentaBancaria{

    constructor(titular:string, saldo:number){
        super(titular,saldo);
    }

}

const cuenta1 = new CuentaAhorro("Diana",500);
cuenta1.depositar(100);
cuenta1.retirar(50);



class Persona{
    nombre: string;
    edad: number;

    constructor(nombre:string, edad:number){

        if(edad <= 0){
            throw new Error("La edad debe ser mayor que 0");
        }

        this.nombre = nombre;
        this.edad = edad;
    }
}

class Estudiante extends Persona{

    constructor(nombre:string, edad:number){
        super(nombre,edad);
    }

    mostrarRol():void{
        console.log(this.nombre + " es estudiante");
    }

}

class Docente extends Persona{

    constructor(nombre:string, edad:number){
        super(nombre,edad);
    }

    mostrarRol():void{
        console.log(this.nombre + " es docente");
    }

}

const estudiante1 = new Estudiante("Damary",20);
estudiante1.mostrarRol();

const docente1 = new Docente("Sindy",40);
docente1.mostrarRol();