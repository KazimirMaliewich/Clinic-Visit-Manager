class Components {
    constructor({id, text, className, element}){
        this.element = document.createElement(element)
        this.id = id
        this.text = text
        this.className = className
    }

    render(){
        if (this.id) this.element.id = this.id
        if (this.className) this.element.className = this.className

        if (this.text) {
            this.element.textContent = this.text
        }
        return this.element
    }
}

export default Components;