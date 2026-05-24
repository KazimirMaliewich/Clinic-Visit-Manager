import Components from "../Components.js";
import Form from "../Form/Form.js";
import { modalsConfig } from "../../Configs/configModal.js";
import { configForm } from "../../Configs/configForm.js";
import profile from "../Profle/Profile.js"
class Modal extends Components{
    constructor({id, className, element, title, parent, child = null}){
        super({id ,className, element})
        this.title = title
        this.parent = parent
        this.child = child
    }
    async render(){
        super.render()
        const modalContent = document.createElement("div")
        const span = document.createElement("span")
        span.textContent = "X"
        
        if(modalContent.id === "update-modal"){
            span.addEventListener("click", this.remove.bind(this))
        }else{
            span.addEventListener("click", this.closeModal.bind(this))
        }
        const h3 = document.createElement("h3")
        h3.textContent = this.title
        this.child = await this.child
        span.className = "close"
        modalContent.append(span, h3, this.child)
        
        modalContent.className = "modal-content"
        this.element.append(modalContent)
        this.parent.after(this.element)
        return this.element
    }
    openModal(){
        this.element.classList.add("active")
        
    }
    closeModal(){
        this.element.classList.remove("active")
    }

    removeModal(event){
        event.closest(".modal").remove()
    }
}
const form = new Form(configForm.signup).render()
const signUpModal = new Modal({...modalsConfig.signup, child: form})
signUpModal.render()
const loginForm = new Form(configForm.login).render()
const loginModal = new Modal({...modalsConfig.login, child: loginForm})
loginModal.render()
const createCardForm = new Form(configForm.createCard).render()
const createCardModal = new Modal({...modalsConfig.createCard, child: createCardForm})
createCardModal.render()
//const userProfile = profile.render().then(profile => profile)
// const profileModal = new Modal({...modalsConfig.profile, child: profile.render()})
// profileModal.render()
export { signUpModal, loginModal, createCardModal, Modal }



//<div class="modal-content">
//    <span class="close">&times;</span>
//    <p>Some text in the Modal..</p>
// </div>