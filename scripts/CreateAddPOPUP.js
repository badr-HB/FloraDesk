
export const greaterParent = document.createElement('div')
const divParent = document.createElement('div')
const body = document.querySelector('body')
body.appendChild(greaterParent)
greaterParent.appendChild(divParent)
greaterParent.classList.add('w-full', 'min-h-full', 'flex-1', 'fixed', 'border', 'backdrop-blur-sm', 'hidden')
greaterParent.id = 'popup'
divParent.classList.add('w-[80%]', 'sm:w-[60%]', 'md:w-1/2', 'lg:w-[40%]', 'xl:w-1/4', 'h-[80%]', 'fixed', 'left-1/2', 'top-1/2', '-translate-y-1/2', '-translate-x-1/2', 'rounded-2xl', 'bg-white', 'px-3', 'py-2', 'flex', 'flex-col', 'justify-center')
export const cross = document.createElement('img')
divParent.appendChild(cross)
cross.src = './images/close.png'
cross.classList.add('w-6', 'h-6', 'cursor-pointer', 'absolute', 'right-3', 'top-3')
cross.id = 'cross'
const form = document.createElement('form')
form.id = 'plantForm'
form.classList.add('space-y-6', 'w-full', 'h-fit')
divParent.appendChild(form)


const div1 = document.createElement('div')
form.appendChild(div1)
const inputName = document.createElement('input')
div1.appendChild(inputName)
inputName.type = 'text'
inputName.classList.add('border-2', 'border-green-600', 'w-full', 'py-2', 'px-2', 'rounded-xl', 'focus:outline-none')
inputName.placeholder = 'nom'
inputName.name = 'nom'
export const errorname = document.createElement('p')
errorname.classList.add('text-center', 'text-red-500', 'text-[13px]')
div1.appendChild(errorname)


const div2 = document.createElement('div')
form.appendChild(div2)
const inputscientificName = document.createElement('input')
div2.appendChild(inputscientificName)
inputscientificName.type = 'text'
inputscientificName.classList.add('border-2', 'border-green-600', 'w-full', 'py-2', 'px-2', 'rounded-xl', 'focus:outline-none')
inputscientificName.placeholder = 'scientifique nom'
inputscientificName.name = 'nomscientifique'
export const errorScientifiquename = document.createElement('p')
errorScientifiquename.classList.add('text-center', 'text-red-500', 'text-[12px]')
div2.appendChild(errorScientifiquename)

const div3 = document.createElement('div')
form.appendChild(div3)
const selectCategory = document.createElement('select')
selectCategory.id = 'category'
selectCategory.classList.add('w-full', 'border-2', 'border-green-600', 'rounded-xl')
div3.appendChild(selectCategory)
const CategoryOptions0 = document.createElement('option')
const CategoryOptions1 = document.createElement('option')
const CategoryOptions2 = document.createElement('option')
const CategoryOptions3 = document.createElement('option')
const CategoryOptions4 = document.createElement('option')
const CategoryOptions5 = document.createElement('option')
selectCategory.appendChild(CategoryOptions0)
selectCategory.appendChild(CategoryOptions1)
selectCategory.appendChild(CategoryOptions2)
selectCategory.appendChild(CategoryOptions3)
selectCategory.appendChild(CategoryOptions4)
selectCategory.appendChild(CategoryOptions5)
CategoryOptions0.value = ''
CategoryOptions0.textContent = 'choisi une category'
CategoryOptions1.value = 'Aromatique'
CategoryOptions1.textContent = 'Aromatique'
CategoryOptions2.value = "Plante d'intérieur"
CategoryOptions2.textContent = "Plante d'intérieur"
CategoryOptions3.value = 'Arbre fruitier'
CategoryOptions3.textContent = 'Arbre fruitier'
CategoryOptions4.value = "Succulente"
CategoryOptions4.textContent = "Succulente"
CategoryOptions5.value = "Plante ornementale"
CategoryOptions5.textContent = "Plante ornementale"
export const categoryerror = document.createElement('p')
categoryerror.classList.add('text-red-500', 'text-center', 'text-[12px]')
div3.appendChild(categoryerror)

const div4 = document.createElement('div')
form.appendChild(div4)
const selectExposition = document.createElement('select')
selectExposition.id = 'exposition'
selectExposition.classList.add('w-full', 'border-2', 'border-green-600', 'rounded-xl')
div4.appendChild(selectExposition)
const ExpositionOptions0 = document.createElement('option')
const ExpositionOptions1 = document.createElement('option')
const ExpositionOptions2 = document.createElement('option')
const ExpositionOptions3 = document.createElement('option')
const ExpositionOptions4 = document.createElement('option')
selectExposition.appendChild(ExpositionOptions0)
selectExposition.appendChild(ExpositionOptions1)
selectExposition.appendChild(ExpositionOptions2)
selectExposition.appendChild(ExpositionOptions3)
selectExposition.appendChild(ExpositionOptions4)
ExpositionOptions0.value = ''
ExpositionOptions0.textContent = 'choisi une exposition'
ExpositionOptions1.value = "Mi-ombre"
ExpositionOptions1.textContent = "Mi-ombre"
ExpositionOptions2.value = "Plein soleil"
ExpositionOptions2.textContent = "Plein soleil"
ExpositionOptions3.value = "Lumière indirecte"
ExpositionOptions3.textContent = "Lumière indirecte"
ExpositionOptions4.value = "Ombre"
ExpositionOptions4.textContent = "Ombre"
export const expositionerror = document.createElement('p')
expositionerror.classList.add('text-center', 'text-red-500', 'text-[12px]')
div4.appendChild(expositionerror)

const div5 = document.createElement('div')
form.appendChild(div5)
const selectWatering = document.createElement('select')
selectWatering.classList.add('w-full', 'border-2', 'border-green-600', 'rounded-xl')
div5.appendChild(selectWatering)
const WateringOptions0 = document.createElement('option')
const WateringOptions1 = document.createElement('option')
const WateringOptions2 = document.createElement('option')
const WateringOptions3 = document.createElement('option')
selectWatering.appendChild(WateringOptions0)
selectWatering.appendChild(WateringOptions1)
selectWatering.appendChild(WateringOptions2)
selectWatering.appendChild(WateringOptions3)
selectWatering.id = 'water'
WateringOptions0.value = ''
WateringOptions0.textContent = 'choisi une Watering'
WateringOptions1.value = "Fréquent"
WateringOptions1.textContent = "Fréquent"
WateringOptions2.value = "Faible"
WateringOptions2.textContent = "Faible"
WateringOptions3.value = "Modéré"
WateringOptions3.textContent = "Modéré"
export const wateringerror = document.createElement('p')
div5.appendChild(wateringerror)
wateringerror.classList.add('text-center', 'text-red-500', 'text-[12px]')

const div6 = document.createElement('div')
form.appendChild(div6)
const quantity = document.createElement('input')
div6.appendChild(quantity)
quantity.type = 'number'
quantity.placeholder = 'quantity'
quantity.classList.add('border-2', 'border-green-600', 'w-full', 'py-2', 'px-2', 'rounded-xl', 'focus:outline-none')
quantity.name = 'quantity'
export const quantityerror = document.createElement('p')
quantityerror.classList.add('text-center', 'text-red-500', 'text-[12px]')
div6.appendChild(quantityerror)

const div7 = document.createElement('div')
form.appendChild(div7)
const price = document.createElement('input')
div7.appendChild(price)
price.type = 'number'
price.placeholder = 'price'
price.classList.add('border-2', 'border-green-600', 'w-full', 'py-2', 'px-2', 'rounded-xl', 'focus:outline-none')
price.name = 'prix'
export const priceerror = document.createElement('p')
priceerror.classList.add('text-center', 'text-red-500', 'text-[12px]')
div7.appendChild(priceerror)

export const submitBtn = document.createElement('input')
const div8 = document.createElement('div')
form.appendChild(div8)
div8.appendChild(submitBtn)
export const btnerror1 = document.createElement('p')
div8.appendChild(btnerror1)
btnerror1.classList.add('text-center', 'text-red-500', 'text-[12px]')
submitBtn.type = 'submit'
submitBtn.value = 'submit'
submitBtn.id = 'submit'
submitBtn.classList.add('border', 'w-full', 'py-2', 'px-2', 'rounded-xl', 'cursor-pointer', 'hover:bg-green-600', 'hover:border-transparent', 'hidden')

export const editbtn = document.createElement('input')
const div9 = document.createElement('div')
form.appendChild(div9)
div9.appendChild(editbtn)
editbtn.type = 'submit'
editbtn.value = 'edit'
editbtn.id = 'edit'
editbtn.classList.add('border', 'w-full', 'py-2', 'px-2', 'rounded-xl', 'cursor-pointer', 'hover:bg-blue-600', 'hover:border-transparent', 'hidden')
