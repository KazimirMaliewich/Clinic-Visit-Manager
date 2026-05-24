import Components from "../Components.js";

class TextArea extends Components{
    constructor({placeholder, label, name, required, id, className, element}){
        super({id, className, element})
        this.placeholder = placeholder
        this.labelText = label
        this.name = name
        this.required = required || true
    }

    render(){
        super.render()
        const label = document.createElement("label")
        label.textContent = this.labelText
        this.element.name = this.name
        this.element.required = this.required
        this.element.placeholder = this.placeholder
        label.append(this.element)
        this.label = label
        return this.label
    }

}

export default TextArea