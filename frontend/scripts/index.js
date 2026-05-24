import header from "./Components/Header/Header.js";
import api from "./API/API.js";
import footer from "./Components/Footer/Footer.js";
import Button from "./Components/Buttons/Buttons.js";
import { configButtons } from "./Configs/configButtons.js";
import { parent } from "./Components/Constances/Constant.js";
import Search from "./Components/Search/Search.js"
import cardList from "./Components/Card/CardList.js"
import Form from "./Components/Form/Form.js"
import { configForm } from "./Configs/configForm.js"
async function init() {
    let button = [];
    if (api.token) {
        button.push(new Button(configButtons.createCard).render())
        button.push(new Button(configButtons.profile).render())
    } else {

        button.push(new Button(configButtons.login).render())
        button.push(new Button(configButtons.signUp).render())
    }
    const id = api.token ? "createCard" : "auth"
    const headerElement = header.render(button, id)
    parent.append(headerElement)
    if (api.token) {
        const form = new Form(
            configForm.search
        ).render()
        const search = new Search([form], "search", "search").render()
        parent.append(search)
        const cards = await api.getRequest("/cards")
        cardList.render(cards)

    }
}

init();