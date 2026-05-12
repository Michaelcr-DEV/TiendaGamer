export function userVIP(cantidadProductos,nuevoTotal){
    if (cantidadProductos > 20 && nuevoTotal> 1000){
            return `VIP`
    }else{
            return `Regular`
    }
}