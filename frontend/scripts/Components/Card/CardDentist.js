import Card from "./Card.js"
class CardDentist extends Card{
    constructor({data, className, element}){
        super({data, className, element})
    }

    render(){
        const lastVisit = document.createElement("p")
        const dentistWrapper = document.createElement("div")
        dentistWrapper.id = `dentisto-${this.data.id}`
        lastVisit.textContent = `Last Visit: ${this.data.lastVisitDate.split("T")[0]}`
        this.element.append(lastVisit)
        return this.element
    }
}


export default CardDentist