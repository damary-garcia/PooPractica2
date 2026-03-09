type GeneroEmpleado= 'M'| 'F';

 class empleado{
    nombre: string;
    genero: GeneroEmpleado;
    edad: number;
    numeroDeEmpleado: number


    constructor(nombre: string, genero: GeneroEmpleado, edad: number, numeroDeEmpleado: number){
   this.nombre=nombre;
   this.genero=genero;
   this.edad=edad;
   this.numeroDeEmpleado=numeroDeEmpleado
    }

     ValidarDatos(nombre: string, genero: GeneroEmpleado, edad: number, numeroDeEmpleado: number){

           if (nombre.trim().length < 3)
      throw new Error("El nombre debe tener al menos 3 caracteres");

    if (genero !== "M" && genero !== "F")
      throw new Error("El genero solo puede ser M o F");

    if (edad < 18)
      throw new Error("El empleado debe ser mayor de edad");

    if (numeroDeEmpleado < 1000000)
      throw new Error("El numero de empleado debe ser mayor a 1000000");
  }
}

const empleado1 = new empleado("Jennifer","F",25, 12346730);
empleado1.ValidarDatos;
    






// // Empleado tiempo completo

// export class EmpleadoTiempoCompleto extends empleado{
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

// export class EmpleadoPorHoras extends empleado{
//     horasTrabajadas: number;
//     tarifaPorHora:number;

//     constructor(nombre: string, genero: GeneroEmpleado, edad: number, numeroDeEmpleado: number, horasTrabajadas: number,tarifaPorHora:number ){
//      super(nombre,genero,edad,numeroDeEmpleado);
//      this.horasTrabajadas=horasTrabajadas;
//      this.tarifaPorHora=tarifaPorHora;   
//     }

//     calcularSalario():number {
//         return this.horasTrabajadas * this.tarifaPorHora;
//     }
// }

// const empleado3 = new EmpleadoPorHoras("Diana", 'F', 20, 342145, 20,2.5,);
// empleado3.calcularSalario;
// console.table(EmpleadoPorHoras)