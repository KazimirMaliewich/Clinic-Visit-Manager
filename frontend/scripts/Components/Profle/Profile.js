import api from "../../API/API.js"
import { urls } from "../Constances/Constant.js"
class Profile {
    constructor() {
        this.div = document.createElement("div")
    }

    async render() {
        this.div.innerHTML = ""
        const data = await api.getRequest(urls.profile)
        const fullName = document.createElement("h3")
        const phoneNumber = document.createElement("p")
        const email = document.createElement("p")

        fullName.textContent = await data.fullName
        phoneNumber.textContent = await data.phoneNumber
        email.textContent = await data.email

        this.div.append(fullName, phoneNumber, email)
        return this.div 
    }
}

export default new Profile()