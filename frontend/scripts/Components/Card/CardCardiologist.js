import Card from "./Card.js"
class CardCardiologist extends Card{
    constructor({data, className, element}){
        super({data, className, element})
    }
    
    render(){
        const pressure = document.createElement("p")
        const massIndex = document.createElement("p")
        const heartRelatedDiseases = document.createElement("p")
        const age = document.createElement("p")
        const cardiologWrapper = document.createElement("div")
        cardiologWrapper.id = `cardio-${this.data.id}`
        pressure.textContent = `Pressure: ${this.data.heartPressure}`
        massIndex.textContent = `mass Index: ${this.data.weight}`
        heartRelatedDiseases.textContent = `Heart Related Diseases: ${this.data.heartillnesses}`
        age.textContent = `Age: ${this.data.age}`

        this.element.append(pressure, massIndex, heartRelatedDiseases, age)
        return this.element
    }
}

export default CardCardiologist