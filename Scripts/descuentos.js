export function calcularDescuento(totalUsd) {
    if (totalUsd > 0 && totalUsd <= 199.99) {
        return 0
    }else if (totalUsd >= 200 && totalUsd < 500) { 
             
            return 5
    }else if (totalUsd > 500){
            return 12 
    }else {
            return 0 
    }
    
}