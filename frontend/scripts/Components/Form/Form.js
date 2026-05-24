import Components from "../Components.js"
class Form extends Components {
    constructor({ buttons = [], inputs = [], select = [], textarea = [], id, className, element, onsubmit, elementId }, card) {
        super({ id, className, element })
        this.buttons = buttons
        this.inputs = inputs
        this.select = select
        this.textarea = textarea
        this.onsubmit = onsubmit
        this.elementId = elementId
        this.card = card || {}
    }
    render() {
        super.render()
        const div = document.createElement("div")
        const secondDiv = document.createElement("div")
        div.className = "select-wrapper"
        div.id = this.elementId
        this.inputs.forEach(el => {
            const input = el.querySelector("input")
            if (input.type === "date" && this.card[input.name]) {
                const date = new Date(this.card[input.name])
                input.value = date.toISOString().split("T")[0]
            } else {
                input.value = this.card[input.name] || ""
            }
            div.append(el)
        });
        this.select.forEach(el => {
            const select = el.querySelector("select")
            select.value = this.card[select.name] || ""
            if (select.name === "doctor" && this.card.doctor) {
                select.value = this.card.doctor.speciality || ""
            }
            if (select.name === "doctor") {
                secondDiv.append(el)
            } else {
                div.append(el)
            }
        });
        this.textarea.forEach(el => {
            const textarea = el.querySelector("textarea")
            textarea.value = this.card[textarea.name] || ""
            div.append(el)
        });
        this.buttons.forEach(el => {
            div.append(el)
        });
        this.element.addEventListener("submit", this.onsubmit)
        this.element.append(secondDiv, div)
        return this.element
    }
}

export default Form