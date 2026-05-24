import Card from "./Card.js"
class CardTherapist extends Card{
    constructor({data, className, element}){
        super({data, className, element})
    }
    
    render(){
        const age = document.createElement("p")
        const therapistWrapper = document.createElement("div")
        therapistWrapper.id = `therapist-${this.data.id}`
        age.textContent = `Age: ${this.data.age}`
        this.element.append(age)
        return this.element
    }
}

export default CardTherapist