import { errorname, errorScientifiquename, categoryerror, expositionerror, wateringerror, quantityerror, priceerror } from "./CreateAddPOPUP.js"

export const validate = (nom, scientifiquenom, quantity, price, watering, exposition, category) => {

    if (/^[A-Za-z]+ ?[A-Za-z]*$/.test(nom) && nom.length >= 4) {
        errorname.textContent = ''
    }
    else {
        errorname.textContent = 'Minimum 4 caractères, sans chiffres ni caractères spéciaux'
    }
    // 
    if (/^[A-Za-z]+ ?[A-Za-z]*$/.test(scientifiquenom) && scientifiquenom.length >= 4) {
        errorScientifiquename.textContent = ''
    }
    else {
        errorScientifiquename.textContent = 'Minimum 4 caractères, sans chiffres ni caractères spéciaux'
    }
    // 
    if (quantity > 0) {
        quantityerror.textContent = ''
    }
    else {
        quantityerror.textContent = 'nombre doit etre superrieur que 0'
    }
    // 
    if (price >= 0) {
        priceerror.textContent = ''
    }
    else {
        priceerror.textContent = 'nombre doit etre superrieur que 0'
    }
    // 
    if (category.value != "") {
        categoryerror.textContent = ''
    }
    else {
        categoryerror.textContent = 'choisi une choix'
    }
    // 
    if (exposition.value != '') {
        expositionerror.textContent = ''
    }
    else {
        expositionerror.textContent = 'choisi une choix'
    }
    // 
    if (watering.value != "") {
        wateringerror.textContent = ''
    }
    else {
        wateringerror.textContent = 'choisi une choix'
    }
    //

    if ((/^[A-Za-z]+ ?[A-Za-z]*$/.test(nom) && nom.length >= 4) && (/^[A-Za-z]+ ?[A-Za-z]*$/.test(scientifiquenom) && scientifiquenom.length >= 4) && quantity > 0 && price >= 0 && watering.value != "" && exposition.value != "" && category.value != "") {
        return true
    }
}