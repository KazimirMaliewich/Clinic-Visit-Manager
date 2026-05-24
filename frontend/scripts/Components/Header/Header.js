class Header {
    constructor(){

    }
    render(element ,id){
        const header = document.createElement("header")
        header.innerHTML = '<img src="" alt="logo">'
        header.className = "header"
        const div = document.createElement("nav");
        div.id = id
        element.forEach((el) => (div.append(el)))
        header.append(div)
        this.header = header
        return this.header
    };
    changeButtons(elements, id){
        const div = document.querySelector(id)
        div.innerHTML = ""
        elements.forEach((el) => div.append(el))
    }
}


export default new Header()