import Input from "./Input.js";

class InputWithIcons extends Input {
    constructor({ type, id, className, element, label, placeholder, name, labelClassName, secondIconElement, iconElement }) {
        super({ id, className, element, label, placeholder, name, type })
        this.iconElement = iconElement;
        this.secondIconElement = secondIconElement;
        this.labelClassName = labelClassName;
    }

    render() {
        super.render()
        this.label.className = this.labelClassName;
        this.label.innerHTML += this.iconElement + this.secondIconElement;
        this.label.addEventListener("click", (event) => {
    if (
        event.target.classList.contains("icon-password") &&
        event.target.classList.contains("fa-eye")
    ) {
        this.togglePassword(event, "text", ".fa-eye-slash");
    } 
    else if (
        event.target.classList.contains("icon-password") &&
        event.target.classList.contains("fa-eye-slash")) {
        this.togglePassword(event, "password", ".fa-eye");
    }
});
        return this.label
    }

    togglePassword(event, type, className) {
        const passwordType = event.currentTarget.querySelector("input")
        passwordType.type = type
        event.target.classList.remove("active")
        const showPasswordIcon = event.currentTarget.querySelector(className)
        showPasswordIcon.classList.add("active");
    }
}

export default InputWithIcons;