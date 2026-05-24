import { signUpModal, loginModal, createCardModal } from "../Components/Modal/Modal.js"
import api from "../API/API.js"
import { urls } from "../Components/Constances/Constant.js"
import { Modal } from "../Components/Modal/Modal.js"
import Form from "../Components/Form/Form.js"
import profile from "../Components/Profle/Profile.js"
import { modalsConfig } from "./configModal.js"
import { configForm } from "./configForm.js"
import Card from "../Components/Card/Card.js"
import CardCardiologist from "../Components/Card/CardCardiologist.js"
import CardDentist from "../Components/Card/CardDentist.js"
import CardTherapist from "../Components/Card/CardTherapist.js"
import Button from "../Components/Buttons/Buttons.js"
import cardList from "../Components/Card/CardList.js"
import Select from "../Components/Select/Select.js"
import {select} from "./configInputs.js"
export const configButtons = {
    createCard: {
        className: "btn",
        id: "create-card",
        text: "Create Card",
        element: "button",
        onclick: (event) => {
            createCardModal.openModal()
        }
    },
    login: {
        className: "btn",
        id: "login",
        text: "Login",
        element: "button",
        onclick: (event) => {
            loginModal.openModal()
        },
        type: "button"
    },

    signUp: {
        className: "btn",
        id: "signup",
        text: "SignUp",
        element: "button",
        onclick: (event) => {
            signUpModal.openModal()
        }
    },

    submitLogin: {
        className: "btn",
        id: "submit",
        text: "Submit",
        element: "button",
        type: "submit"
    },

    cancel: {
        className: "cancelBtn",
        id: "cancel",
        text: "Cancel",
        element: "button",
        type: "reset"
    },
    profile: {
        className: "profileButton",
        id: "profile",
        text: "Profile",
        element: "button",
        onclick: (event) => {
            const profileModal = new Modal({ ...modalsConfig.profile, child: profile.render() })
            profileModal.render()
            profileModal.openModal()
        }
    },
    showmore: {
        className: "showmoreButton",
        id: "showmore",
        text: "Show More",
        element: "button",
        async onclick(event){
            const parent = event.target.closest("li")
            const id = parent.id.split(" ")[1]
            const card = await api.getRequest(urls.cards, id)
            const showmoreCard = await new Card({data: card}).showMoreRender()
            event.target.before(showmoreCard)
            const btn = new Button(configButtons.hide).render()
            event.target.replaceWith(btn)
            switch(card.doctor.speciality){
                case "cardiologist":
                    const showmoreCardiologist = new CardCardiologist({data: card, element: "div"}).render()
                    event.target.before(showmoreCardiologist)
                    break;
                case "dentist":
                    const showmoreDentist = new CardDentist({data: card, element: "div"}).render()
                    event.target.before(showmoreDentist)
                    break;
                case "therapist":
                    const showmoreTherapist = new CardTherapist({data: card, element: "div"}).render()
                    event.target.before(showmoreTherapist)
                    break;
            }
        }
    },

    hide: {
        className: "hideButton",
        id: "",
        text: "hide",
        element: "button",
        onclick: (event) => {
            const li = event.target.closest("li")
            const id = li.id.split(" ")[1]
            const str = `#wrapper-${id}`
            const wrapper = li.querySelector(str)
            wrapper.remove()
            const btn = new Button(configButtons.showmore).render()
            event.target.replaceWith(btn)
        }
    },

    deleteCard: {
        className: "deleteButton",
        id: "",
        text: "delete",
        element: "button",
        onclick: async (event) => {
            const li = event.target.closest("li")
            const id = li.id.split(" ")[1]
            const data = await api.deleteRequest(urls.cards, id)
            if(data.message === "succesfull delete"){
                cardList.deleteCard(id)
            }
        }
    },

    updateCard: {
        className: "updateButton",
        id: "",
        text: "update",
        element: "button",
        onclick: async (event) => {
            const li = event.target.closest("li")
            const id = li.id.split(" ")[1]
            const card = await api.getRequest(urls.cards, id)
            let updateForm = null;
            switch(card.doctor.speciality){
                case "cardiologist":
                    updateForm = new Form(configForm.cardiologistCase, card).render()
                    break;
                case "dentist":
                    updateForm = new Form(configForm.dentistCase, card).render()
                    break;
                case "therapist":
                    updateForm = new Form(configForm.therapistCase, card).render()
                    break;
            }
            const doctorSelect = new Select(select.updateDoctor).render()
            doctorSelect.querySelector("select").value = card.doctor.speciality
            updateForm.dataset.id = id
            updateForm.prepend(doctorSelect)
            const updateModal = new Modal({...modalsConfig.update, child: updateForm})
            updateForm.modal = updateModal;
            updateModal.render()
            updateModal.openModal()
        }
    },

    searchCard: {
        className: "searchButton",
        id: "",
        text: "search",
        element: "button",
    },

    update: {
        className: "update-button",
        id: "",
        text: "update",
        element: "button",
        onclick: async (event) => {

        }
    },

    submitSearch: {
        className: "submit-button",
        id: "",
        text: "search",
        element: "button",
        type: "submit",
    },

    clearSearch: {
        className: "clear-search",
        id: "clearSearch",
        text: "clear",
        element: "button",
        
    }

}

//достать id карточки к которой привязана кнопка
//сделать запрос на backend
//створити div куди покласти инфо
//вставити над кнопкою