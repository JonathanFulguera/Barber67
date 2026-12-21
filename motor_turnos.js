// =========================================================================
// PROYECTO INTEGRADOR - MÓDULO 2: MOTOR DE DATOS Y DECISIONES DE TURNOS
// Emprendimiento: Barber67
// =========================================================================

// 1. DICCIONARIO DE DATOS Y CONFIGURACION INICIAL
const NOMBRE_NEGOCIO = "Barberia67";
const IVA_PORCENTAJE = 0.21;


let nombreCliente = "Julian Ramirez";
let fechaTurno = "";
let horaturno = "";
let servicioSeleccionado = "Turno simple";
let precioBaseServicio = 10000;
let cuposDisponiblesDia = 10;
let esClienteVip = false;
let codigoCuponIngresado = "PROMO67";
let agendaAbierta = true;



console.log(`====================================================`);
console.log(`BIENVENIDO A ${NOMBRE_NEGOCIO.toUpperCase()}`);
console.log(`Procesando solicitud de reserva para: ${nombreCliente}`);
console.log(`====================================================
`);


// 2. REGLA DE NEGOCIO 1: EVALUACIÓN DE DISPONIBILIDAD DE AGENDA

//Regla 1 (Autorización de Reserva): "SI los cupos disponibles en el día
// son mayores a cero & la agenda del negocio no está bloqueada, ENTONCES
// la reserva se autoriza y se descuenta un cupo. SINO, la reserva se 
// rechaza por falta de disponibilidad."


let reservaAutorizada = false;

if (cuposDisponiblesDia > 0 && agendaAbierta === true){
    reservaAutorizada = true;
    cuposDisponiblesDia--;
    console.log("¡Felicidades! Reserva confirmada");
}else {
    console.log("No es posible reservar. Cupos agotados");
}

//#Regla 2 (Cálculo de tarifas y descuentos comprobados): "SI el cliente
// es VIP O el código de cupón ingresado es igual a 'PROMO67', ENTONCES
// se aplica un 20% de descuento sobre el precio base. SINO, el precio
// se mantiene sin descuento."

// 3. REGLA DE NEGOCIO 2: CÁLCULO DE DESCUENTOS Y TARIFA FINAL

if (reservaAutorizada === true){
    let porcentajeDescuento = 0;
    
    if(esClienteVip === true || codigoCuponIngresado ==="PROMO67"){
        porcentajeDescuento = 0.20;
        console.log("Felicidades se aplico un 20% de descuento por categoría VIP");
    }else{
        console.log("No se registran descuentos aplicables. :(");
    }
    // Cálculos matemáticos
    const montoDescuento = precioBaseServicio * porcentajeDescuento;
    const precioConDescuento = precioBaseServicio - montoDescuento;
    const montoIVA = precioConDescuento * IVA_PORCENTAJE;
    const precioFinalTotal = precioConDescuento + montoIVA;

    // Muestra de resultados procesados con Template Literals
    console.log(`
    ----------------------------------------------------`);
    console.log(`RESUMEN DE FACTURACIÓN DE TURNO:`);
    console.log(`- Cliente: ${nombreCliente}`);
    console.log(`- Servicio: ${servicioSeleccionado}`);
    console.log(`- Precio Base: $${precioBaseServicio}`);
    console.log(`- Descuento Aplicado: -$${montoDescuento}`);
    console.log(`- IVA (21%): +$${montoIVA}`);
    console.log(`- TOTAL FINAL A PAGAR: $${precioFinalTotal}`);
    console.log(`----------------------------------------------------`);
} else {
    console.log(`
    Proceso finalizado sin emisión de cobro.`);
}   

