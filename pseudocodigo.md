Algoritmo Barber67

    // 1. Declaración e Inicialización de Variables
    Definir nombreCliente, servicioSeleccionado, fechaTurno, horaTurno, codigoCupon Como Texto
    Definir precioBase, descuento, precioFinal, cupoDisponible Como Numero
    Definir esClienteVIP, turnoConfirmado Como Booleano

    cupoDisponible <- 1 // Disponibilidad de ejemplo para la agenda
    esClienteVIP <- Falso
    turnoConfirmado <- Falso

    // 2. Captura de Datos de Entrada
    Escribir "=== PLATAFORMA DE RESERVA DE TURNOS ==="
    Escribir "Ingrese su nombre y apellido:"
    Leer nombreCliente

    Escribir "Ingrese el servicio deseado:"
    Leer servicioSeleccionado

    Escribir "Ingrese la fecha deseada (YYYY-MM-DD):"
    Leer fechaTurno

    Escribir "Ingrese la hora deseada (HH:MM):"
    Leer horaTurno

    Escribir "Ingrese código de cupón (o presione Enter para omitir):"
    Leer codigoCupon

    // 3. Validación de Disponibilidad en Agenda
    Si cupoDisponible > 0 Entonces
        
        Escribir "Verificando disponibilidad... ¡Cupo disponible!"
        precioBase <- 10000 // Precio base asignado al servicio

        // 4. Evaluación de Descuento con Operadores Lógicos (OR / O)
        Si (codigoCupon == "PROMO67") O (esClienteVIP == Verdadero) Entonces
            descuento <- precioBase * 0.20
            Escribir "¡Se ha aplicado un 20% de descuento a tu reserva!"
        Sino
            descuento <- 0
        FinSi

        precioFinal <- precioBase - descuento
        turnoConfirmado <- Verdadero

        // 5. Confirmación y Registro de Salida
        Escribir "=========================================="
        Escribir "¡RESERVA CONFIRMADA CON ÉXITO!"
        Escribir "Cliente: ", nombreCliente
        Escribir "Servicio: ", servicioSeleccionado
        Escribir "Fecha y Hora: ", fechaTurno, " a las ", horaTurno, " hs."
        Escribir "Monto Final a Pagar: $", precioFinal
        Escribir "=========================================="

    Sino
        
        // Rechazo por falta de cupo
        Escribir "=========================================="
        Escribir "LO SENTIMOS: No hay disponibilidad para la fecha ", fechaTurno, " a las ", horaTurno, " hs."
        Escribir "Por favor, intente seleccionar otro horario."
        Escribir "=========================================="

    FinSi

FinAlgoritmo