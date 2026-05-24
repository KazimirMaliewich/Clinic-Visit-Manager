import { parent } from "../Constances/Constant.js"
import Card from "./Card.js"
class CardList {
    constructor(parent) {
        this.main = document.createElement("main")
        this.parent = parent
        this.cardList = {}
        this.cardListId = []
    }
    formatData(cardList) {
        this.cardListId = cardList.map(({ id }) => id)
        this.cardList = cardList.reduce((acc, cur) => {
            acc[cur.id] = cur
            return acc
        }, {})
    }
    async render(cardList) {
        if (!cardList && !cardList.length) {
            this.renderNoData()
            return
        }
        this.formatData(cardList)
        this.renderList()
    }
    addCard(card) {
        this.cardList[card.id] = card
        this.cardListId = [...this.cardListId, card.id]
        this.renderList()
    }

    deleteCard(id) {
        delete this.cardList[id]
        this.cardListId = this.cardListId.filter(item => {
            return item !== +id
        })
        
        this.renderList()
    }

    updateCard(card){
        this.cardList[card.id] = card
        this.renderList()
    }

    renderList() {
        this.main.innerHTML = "";
        if(!this.cardListId.length){
            this.renderNoData()
            return
        }
        const ul = document.createElement("ul")
        this.cardListId.forEach(item => {
            ul.append(new Card({ element: "li", className: "cardItem", data: this.cardList[item] }).render())
        })
        this.main.append(ul)
        this.parent.append(this.main)
    }

    renderNoData() {
        const p = document.createElement("p")
        p.textContent = "There is no cards!!!"
        p.id = "no_cards"
        this.main.append(p)
        this.parent.append(this.main)
        return this.main;
    }
}

const cardList = new CardList(parent)

export default cardList;
// 1 + 1 + 1 + 1 + 1[
//  {
//      id: 1
//     visitDate: data,
//     lastVisitDate: data,
//     description: text,
//     heartPressure: number,
//     priority: number,
//     visitGoal: text,
//     weight: { type: Number, nullable: false },
//     age: { type: Number, nullable: false },
//     heartillnesses: { type: Number, nullable: false }
//     }
// ] 1 + 1
// {
// 1: {
//     id: 1
//     visitDate: data,
//     lastVisitDate: data,
//     description: text,
//     heartPressure: number,
//     priority: number,
//     visitGoal: text,
//     weight: { type: Number, nullable: false },
//     age: { type: Number, nullable: false },
//     heartillnesses: { type: Number, nullable: false }
//     } }}