import {greaterParent} from './CreateAddPOPUP.js'

export const editFunction = () => {
    const Modifier = document.querySelectorAll('.Modifier')
    Modifier.forEach((edit) => {
        edit.addEventListener('click', (event) => {
            greaterParent.classList.remove('hidden')
        })
    })
    
}

