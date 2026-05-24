class Search {
    constructor(children, id, className) {
        this.parent = document.createElement("div")
        this.children = children    
        this.id = id    
        this.className = className
    }

    render() {
        this.parent.id = this.id
        this.parent.className = this.className
        this.parent.append(...this.children)
        return this.parent
    }
}

export default Search