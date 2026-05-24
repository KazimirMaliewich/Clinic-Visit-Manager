import Components from "../Components.js"
import Buttons from "../Buttons/Buttons.js"
import { configButtons } from "../../Configs/configButtons.js"
class Card extends Components{
    constructor({data, className, element}){
        super({className, element})
        this.data = data
    }

    render(){
        const client = document.createElement("p")
        const doctor = document.createElement("p")
        const button = new Buttons(configButtons.showmore).render()
        const deleteButton = new Buttons(configButtons.deleteCard).render()
        const updateButton = new Buttons(configButtons.updateCard).render()
        this.element.id = `Data: ${this.data.id}`
        client.textContent = `Client: ${this.data.fullName}`
    
        doctor.textContent = `Doctor: ${this.data.doctor.speciality}`
        this.element.className = this.className
        this.element.append(client, doctor, button, deleteButton, updateButton)
        return this.element
    }

    showMoreRender(){
        const description = document.createElement("p")
        const priority = document.createElement("p")
        const visitGoal = document.createElement("p")
        const doctorName = document.createElement("p")
        const visitDate = document.createElement("p")
        description.textContent = `Description: ${this.data.description}`
        priority.textContent = `Priority: ${this.data.priority}`
        visitGoal.textContent = `VisitGoal: ${this.data.visitGoal}`
        doctorName.textContent = `DoctorName: ${this.data.doctor.name}`
        visitDate.textContent = `Visit Date: ${this.data.visitDate.split("T")[0]}`
        const div = document.createElement("div")
        div.id = `wrapper-${this.data.id}`
        div.append(description, priority, visitGoal, doctorName, visitDate)
        this.div = div
        return this.div
    }
}

export default Card