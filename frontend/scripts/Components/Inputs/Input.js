import TextArea from "../TextArea/TextArea.js";

class Input extends TextArea{
    constructor({type, id, className, element, label, placeholder, name}){
        super({id, className, element, label, placeholder, name})
        this.type = type
    }

    render(){
        super.render()
        this.element.type = this.type
        return this.label
    }

}

export default Input