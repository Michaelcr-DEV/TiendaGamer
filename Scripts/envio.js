export function calcularEnvio(cantProductos) {
    if (cantProductos < 3) {
        return console.log("No se permiten compras menores a 3 productos \n Vuelva a intentar")
    } else if (cantProductos >= 3 && cantProductos <=10) {
        return 15
        
    }else if (cantProductos > 10){
        return 0
    }else{
        return console.log("Valor ingresado inválido, recarga la página e intenta de nuevo.")
    }
    return calcularEnvio;
}

