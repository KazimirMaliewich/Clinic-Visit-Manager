import Components from "../Components.js";
import Input from "../Inputs/Input.js";
import TextArea from "../TextArea/TextArea.js";
import { configInputs, configTextArea, select } from "../../Configs/configInputs.js";
import Button from "../Buttons/Buttons.js";
import { configButtons } from "../../Configs/configButtons.js";
import cardList from "../Card/CardList.js"

class Select extends Components {
    constructor({ options, value, label, name, required, id, className, element }) {
        super({ id, className, element })
        this.options = options
        this.value = value
        this.label = label
        this.name = name
        this.required = required
        this.ids = ["status", "priority"]
    }

    render() {
        super.render()
        const label = document.createElement("label")
        label.textContent = this.label
        this.element.required = this.required
        this.element.name = this.name
        this.options.forEach((el, index) => {
            const option = document.createElement("option")
            option.value = this.value[index]
            option.textContent = el
            if (index === 0) {
                option.value = ""
                option.disabled = true
                option.selected = true
                option.hidden = true
            } else {
                option.value = this.value[index]
            }
            if (!index) {
                option.disabled = true
            }
            this.element.append(option)
        });
        if (this.ids.includes(this.id)) {
            label.append(this.element)
            return label
        } else if (this.id === "doctor") {
            this.element.addEventListener("change", this.handleChange)
        } else if (this.id === "update-doctor") {
            this.element.addEventListener("change", this.handleUpdateChange)
        }
        label.append(this.element)
        return label
    }
    handleChange = (e) => {
        document.querySelector("#changeDoctor")?.remove()
        const div = document.createElement("div")
        div.className = "select-wrapper"
        div.id = "changeDoctor"
        console.log(div, 111)
        console.log(e.target, 222)
        const input = new Input(configInputs.fullName).render()
        const visitTarget = new Input(configInputs.visitTarget).render()
        const visitDescription = new TextArea(configTextArea.description).render()
        const priority = new Select(
            select.priority).render()
        const visitDate = new Input(configInputs.visitDate).render()
        div.append(input, visitTarget, visitDescription, priority, visitDate)
        switch (e.target.value) {
            case "cardiologist":
                const pressure = new Input(configInputs.pressure).render()
                const massIndex = new Input(configInputs.massIndex).render()
                const heartRelatedDiseases = new TextArea(configTextArea.heartRelatedDiseases).render()
                const ageCardiologist = new Input(configInputs.age).render()
                div.append(pressure, massIndex, heartRelatedDiseases, ageCardiologist)
                break;
            case "dentist":
                const lastVisit = new Input(configInputs.lastVisit).render()
                div.append(lastVisit)
                break;
            case "therapist":
                const age = new Input(configInputs.age).render()
                div.append(age)
                break;
        }
        const submitCard = new Button(configButtons.submitLogin).render()
        const cancelCard = new Button(configButtons.cancel).render()
        div.append(submitCard, cancelCard)
        e.target.after(div)


    }

    handleUpdateChange = (e) => {
        const id = e.target.closest("form").dataset.id
        const updatedCard = cardList.cardList[id]
        document.querySelector("#changeDoctor")?.remove()
        const div = document.createElement("div")
        div.className = "select-wrapper"
        div.id = "changeDoctor"
        const input = this.insertNewInputs("input", updatedCard, "fullName")
        const visitTarget = this.insertNewInputs("input", updatedCard, "visitTarget")
        const visitDescription = this.insertNewInputs("textarea", updatedCard, "description")
        const priority = this.insertNewInputs("select", updatedCard, "priority")
        const visitDate = this.insertNewInputs("input", updatedCard, "visitDate")
        div.append(input, visitTarget, visitDescription, priority, visitDate)
        switch (e.target.value) {
            case "cardiologist":
                const pressure = this.insertNewInputs("input", updatedCard, "pressure")
                const massIndex = this.insertNewInputs("input", updatedCard, "massIndex")
                const heartRelatedDiseases = this.insertNewInputs("textarea", updatedCard, "heartRelatedDiseases")
                const ageCardiologist = this.insertNewInputs("input", updatedCard, "age")
                div.append(pressure, massIndex, heartRelatedDiseases, ageCardiologist)
                break;
            case "dentist":
                const lastVisit = this.insertNewInputs("input", updatedCard, "lastVisit")
                div.append(lastVisit)
                break;
            case "therapist":
                const age = this.insertNewInputs("input", updatedCard, "age")
                div.append(age)
                break;
        }
        const submitCard = new Button(configButtons.submitLogin).render()
        const cancelCard = new Button(configButtons.cancel).render()
        div.append(submitCard, cancelCard)
        e.target.after(div)


    }

    insertNewInputs(el, data, name) {
        let parent
        switch (el) {
            case "input":
                parent = new Input(configInputs[name]).render()
                const input = parent.querySelector(el)
                input.value = data[input.name]
                return parent
            case "textarea":
                parent = new TextArea(configTextArea[name]).render()
                const textarea = parent.querySelector(el)
                textarea.value = data[textarea.name]
                return parent
            case "select":
                parent = new Select(select[name]).render()
                const newSelect = parent.querySelector(el)
                newSelect.value = data[newSelect.name]
                return parent
        }
    }
}

export default Select