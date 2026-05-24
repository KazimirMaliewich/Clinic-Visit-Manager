class API{
    constructor(){
        this.baseURL = "http://localhost:3000/api"
        this.token = localStorage.getItem("token") || null;
    }

    prepareQuerryParams(params){
        if(typeof(params) === "string"){
            return `/${params}`
        }
        if(typeof(params) !== "object" || !Object.keys(params).length){
            return ""
        }
        console.log(params)
        return "?" + Object.entries(params).map((item) => {
                return item.join("=")
            }).join("&")
    }

    async getRequest(URL, querryParams){
        try{
            console.log(querryParams)
            const response = await fetch(`${this.baseURL}${URL}${this.prepareQuerryParams(querryParams)}`, {
                method: "GET", 
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${this.token}`
                }
            })
            const data = await response.json()
            return data
        }catch (error) {
            console.error(error)
        }
    }

    async deleteRequest(URL, params){
        try{
            const response = await fetch(`${this.baseURL}${URL}${this.prepareQuerryParams(params)}`, {
                method: "DELETE",
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${this.token}`
                }
            })
            const data = await response.json()
            return data
        }catch (error) {
            console.error(error)
        }
    }

    async putRequest(URL, params, body){
        try{
            const response = await fetch(`${this.baseURL}${URL}${this.prepareQuerryParams(params)}`, {
                method: "PUT",
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${this.token}`
                },
                body: JSON.stringify(body)
            })
            const data = await response.json()
            return data
        }catch (error) {
            console.error(error)
        }
    }

    async postRequest(URL, body){
        try{
            const response = await fetch(`${this.baseURL}${URL}`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${this.token}`
                },
                body: JSON.stringify(body)
            })
            const data = await response.json()
            return data
        }catch (error) {
            console.error(error)
        }
    }

    async auth(URL, body){
        try{
            const response = await fetch(`${this.baseURL}${URL}`, {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(body)
            })
            const data = await response.json()
            if(response.status >= 300){
                throw new Error(data.message)
            }
            this.token = data.token
            
            localStorage.setItem("token", this.token)
            return {data: this.token, status: true}
        }catch (error) {
            
            return {status: false, data: error.message}
        }
    }
}

export default new API()


