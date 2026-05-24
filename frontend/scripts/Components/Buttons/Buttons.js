import Components from "../Components.js";

class Button extends Components{
    constructor({id, text, className, element, type, onclick}) {
        super({id, text, className, element})
        this.type = type || "button"
        this.onclick = onclick
    }
    render(){
        super.render()
        this.element.type = this.type
        this.element.addEventListener("click", this.onclick)
        return this.element
    }
}

export default Button;

const {id, text, className, element, type, onclick} = {
        className: "btn",
        id: "login",
        text: "Login",
        element: "button",
        onclick: (event) => {
            loginModal.openModal()
        },
        type: "button"
    }