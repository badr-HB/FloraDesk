const load = document.getElementById('load-anime')

const loadingScreen = (dataSuccess) => {
    if (dataSuccess) {
        load.classList.add('hidden')
    }
    else {
        load.innerHTML = `<p class="text-[40px] font-medium">Couldn't get data</p>`
    }
}


