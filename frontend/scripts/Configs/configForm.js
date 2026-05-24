import Input from "../Components/Inputs/Input.js"
import { configInputs, select, configTextArea } from "./configInputs.js"
import Button from "../Components/Buttons/Buttons.js"
import api from "../API/API.js"
import InputWithIcons from "../Components/Inputs/InputWithIcons.js"
import Errors from "../Errors/Errors.js"
import { signUpModal, loginModal, createCardModal } from "../Components/Modal/Modal.js"
import header from "../Components/Header/Header.js"
import { configButtons } from "./configButtons.js"
import Select from "../Components/Select/Select.js"
import TextArea from "../Components/TextArea/TextArea.js"
import { urls } from "../Components/Constances/Constant.js"
import cardList from "../Components/Card/CardList.js"
const dataForm = (searchParam, parent) => {
    const array = parent.querySelectorAll(searchParam);
    return [...array].reduce((acc, curr) => {
        acc[curr.name] = curr.value;
        return acc
    }, {})
}

export const configForm = {
    login: {
        className: "form",
        id: "login-form",
        elementId: "login",
        element: "form",
        inputs: [
            new Input(configInputs.email).render(),
            new InputWithIcons(configInputs.password).render()
        ],
        buttons: [
            new Button({
                className: "btn",
                id: "login",
                text: "Submit",
                element: "button",
                type: "submit"
            }).render(),
            new Button({
                className: "cancelBtn",
                id: "cancel",
                text: "Cancel",
                element: "button",
                type: "reset"
            }).render()
        ],
        async onsubmit(event) {
            event.preventDefault();
            const formData = dataForm("input", event.target)
            const { status, data } = await api.auth("/auth/signin", formData)
            if (!status) {
                const error = new Errors({ id: "error", className: "error", element: "error", text: data })
                event.currentTarget.preppend(error)
                return
            }
            // const {data: cards, status: statusCards} = await api.getRequest("")
            // if(){

            // }
            loginModal.closeModal()
            header.changeButtons([new Button(configButtons.createCard).render(), new Button(configButtons.profile).render()], "#auth")
            const cards = await api.getRequest("/cards")
            cardList.render(cards)
        }
    },

    signup: {
        className: "form",
        id: "signup-form",
        elementId: "signup",
        element: "form",
        inputs: [
            new Input(configInputs.fullName).render(),
            new Input(configInputs.phoneNumber).render(),
            new Input(configInputs.email).render(),
            new InputWithIcons(configInputs.password).render(),
            new InputWithIcons(configInputs.confirmPassword).render()

        ],
        buttons: [
            new Button({
                className: "btn",
                id: "signup",
                text: "Submit",
                element: "button",
                type: "submit"
            }).render(),
            new Button({
                className: "cancelBtn",
                id: "cancel",
                text: "Cancel",
                element: "button",
                type: "reset"
            }).render()

        ],
        async onsubmit(event) {
            event.preventDefault();
            const error = event.currentTarget.querySelector("#error");
            if (error) {
                error.remove();
            }
            const formData = dataForm("input", event.target)
            if (formData.password !== formData.confirmPassword) {
                const error = new Errors({ id: "error", className: "error", element: "span", text: "passwords are not the same" }).render()
                event.currentTarget.append(error)
                return
            }
            const { confirmPassword, ...rest } = formData
            const { status, data } = await api.auth("/auth/signup", rest)
            if (!status) {
                const error = new Errors({ id: "error", className: "error", element: "span", text: data }).render()
                event.target.prepend(error)
                return
            }
            signUpModal.closeModal()
            header.changeButtons([new Button(configButtons.createCard).render(), new Button(configButtons.profile).render()], "#auth")
            const cards = await api.getRequest("/cards")
            cardList.render(cards)
        }
    },

    createCard: {
        className: "form",
        id: "create-modal",
        elementId: "changeDoctor",
        element: "form",
        select: [
            new Select(select.doctor).render()
        ],

        async onsubmit(event) {
            event.preventDefault();
            const error = event.currentTarget.querySelector("#error");
            if (error) {
                error.remove();
            }
            const inputData = dataForm("input", event.target)
            const selectData = dataForm("select", event.target)
            const textareaData = dataForm("textarea", event.target)
            const formData = { ...inputData, ...selectData, ...textareaData }
            const card = await api.postRequest(urls.cards, formData)
            cardList.addCard(card)
            createCardModal.closeModal();
        }
    },

    update: {
        className: "form",
        id: "update-modal",
        elementId: "changeDoctor",
        element: "form",
        inputs: [
            new Input(configInputs.fullName).render(),
            new Input(configInputs.visitTarget).render(),
            new Input(configInputs.visitDate).render(),
            new Input(configInputs.lastVisit).render(),
            new Input(configInputs.pressure).render(),
            new Input(configInputs.massIndex).render(),
            new Input(configInputs.age).render(),
        ],
        textarea: [
            new TextArea(configTextArea.description).render(),
            new TextArea(configTextArea.heartRelatedDiseases).render()
        ],
        select: [
            new Select(select.priority).render(),
            new Select(select.doctor).render()
        ],
        buttons: [
            new Button({
                className: "btn",
                id: "update",
                text: "Update",
                element: "button",
                type: "submit"
            }).render(),
            new Button({
                className: "cancelBtn",
                id: "cancel-update",
                text: "Cancel",
                element: "button",
                type: "reset"
            }).render()
        ],

        async onsubmit(event) {
            submitHandler(event)
        }
    },

    cardiologistCase: {
        className: "form",
        id: "cardiologistCase-modal",
        element: "form",
        inputs: [
            new Input(configInputs.fullName).render(),
            new Input(configInputs.visitTarget).render(),
            new Input(configInputs.visitDate).render(),
            new Input(configInputs.pressure).render(),
            new Input(configInputs.massIndex).render(),
            new Input(configInputs.age).render(),
        ],

        textarea: [
            new TextArea(configTextArea.description).render(),
            new TextArea(configTextArea.heartRelatedDiseases).render()
        ],
        select: [
            new Select(select.priority).render()
        ],
        buttons: [
            new Button({
                className: "btn",
                id: "update",
                text: "Update",
                element: "button",
                type: "submit"
            }).render(),
            new Button({
                className: "cancelBtn",
                id: "cancel-update",
                text: "Cancel",
                element: "button",
                type: "reset"
            }).render()
        ],

        async onsubmit(event) {
            submitHandler(event)
        }
    },

    dentistCase: {
        className: "form",
        id: "dentistCase-modal",
        element: "form",
        inputs: [
            new Input(configInputs.fullName).render(),
            new Input(configInputs.visitTarget).render(),
            new Input(configInputs.visitDate).render(),
            new Input(configInputs.lastVisit).render(),
        ],

        textarea: [
            new TextArea(configTextArea.description).render()
        ],
        select: [
            new Select(select.priority).render()
        ],
        buttons: [
            new Button({
                className: "btn",
                id: "update",
                text: "Update",
                element: "button",
                type: "submit"
            }).render(),
            new Button({
                className: "cancelBtn",
                id: "cancel-update",
                text: "Cancel",
                element: "button",
                type: "reset"
            }).render()
        ],

        async onsubmit(event) {
            submitHandler(event)
        }
    },

    therapistCase: {
        className: "form",
        id: "therapistCase-modal",
        element: "form",
        inputs: [
            new Input(configInputs.fullName).render(),
            new Input(configInputs.visitTarget).render(),
            new Input(configInputs.visitDate).render(),
            new Input(configInputs.age).render(),
        ],

        textarea: [
            new TextArea(configTextArea.description).render()
        ],
        select: [
            new Select(select.priority).render()
        ],
        buttons: [
            new Button({
                className: "sumbit-search",
                id: "searchSubmit",
                text: "search",
                element: "button",
                type: "submit"
            }).render(),
            new Button({
                className: "cancel-search",
                id: "searchCancel",
                element: "button"
            }).render()
        ],

        async onsubmit(event) {
            submitHandler(event)
        }
    },

    search: {
        className: "search",
        id: "search-card",
        elementId: "search",
        element: "form",
        buttons: [
            new Button({
                className: "submit-search",
                id: "searchSubmit",
                text: "search",
                element: "button",
                type: "submit"
            }).render(),

            new Button({
                className: "clear-search",
                id: "clearSearch",
                text: "clear",
                element: "button",
                onclick: async (event) => {
            const form = event.target.closest("form")
            const cards = await api.getRequest(urls.cards)
            const inputs = form.querySelectorAll("input")
            const selects = form.querySelectorAll("select")
            inputs.forEach(item => {
                item.value = ""
            })
            selects.forEach(item => {
                item.value = ""
                console.log(item.value, 22)

            })
            cardList.render(cards)
        }
            }).render()
        ],
        inputs: [
            new Input(configInputs.search).render()
        ],
        select: [
            new Select(select.priority).render(),
            new Select(select.status).render()
        ],
        async onsubmit(event) {
            event.preventDefault();
            const inputData = dataForm("input", event.target)
            const selectData = dataForm("select", event.target)
            const formData = { ...inputData, ...selectData }
            const card = await api.getRequest(urls.search, formData)
            cardList.render(card)
        }
    },


}

async function submitHandler(event) {
    event.preventDefault();
    const error = event.currentTarget.querySelector("#error");
    if (error) {
        error.remove();
    }
    const inputData = dataForm("input", event.target)
    const selectData = dataForm("select", event.target)
    const textareaData = dataForm("textarea", event.target)
    const formData = { ...inputData, ...selectData, ...textareaData }
    const id = event.target.dataset.id
    const card = await api.putRequest(urls.cards, id, formData)
    cardList.updateCard(card)
    event.target.modal.removeModal(event.target);
    //updateCardModal.closeModal();
}