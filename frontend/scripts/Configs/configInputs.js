export const configInputs = {
    email: {
        id: "email",
        name: "email",
        label: "Enter your email",
        placeholder: "example@gmail.com",
        className: "",
        element: "input",
        type: "email"

    },
    password: {
        id: "password",
        name: "password",
        label: "Enter your password",
        placeholder: "Abc",
        className: "",
        element: "input",
        type: "password",
        labelClassName: "input-wrapper",
        iconElement: `<i class="fas fa-eye icon-password active"></i>`,
        secondIconElement: `<i class="fas fa-eye-slash icon-password"></i>`
    },

    confirmPassword: {
        id: "confirmPassword",
        name: "confirmPassword",
        label: "Confirm your password",
        placeholder: "Confirm your password",
        className: "",
        element: "input",
        type: "password",
        labelClassName: "input-wrapper",
        iconElement: `<i class="fas fa-eye-slash icon-password ">`,
        secondIconElement: `<i class="fas fa-eye-slash icon-password"></i>`
    },

    fullName: {
        id: "fullname",
        name: "fullName",
        label: "Enter your fullname",
        placeholder: "Enter your full name",
        className: "",
        element: "input",
        type: "text",
        labelClassName: "input-wrapper",
    },

    phoneNumber: {
        id: "phone",
        name: "phoneNumber",
        label: "Enter your phone number",
        placeholder: "Enter your phone Number",
        className: "",
        element: "input",
        type: "text",
        labelClassName: "input-wrapper",
    },

    visitTarget: {
        id: "visitTarget",
        name: "visitGoal",
        label: "Visit target",
        placeholder: "Enter visit target",
        className: "",
        element: "input",
        type: "text",
        labelClassName: "input-wrapper",
    },

    visitDate: {
        id: "visitDate",
        name: "visitDate",
        label: "Visit date",
        placeholder: "Enter visit date",
        className: "",
        element: "input",
        type: "date",
        labelClassName: "input-wrapper",
    },

    pressure: {
        id: "pressure",
        name: "heartPressure",
        label: "Usual pressure",
        placeholder: "Enter usual pressure",
        className: "",
        element: "input",
        type: "text",
        labelClassName: "input-wrapper",
    },
    
    massIndex: {
        id: "massIndex",
        name: "weight",
        label: "Body mass index",
        placeholder: "Enter body mass index",
        className: "",
        element: "input",
        type: "text",
        labelClassName: "input-wrapper",
    },

    age: {
        id: "age",
        name: "age",
        label: "Age",
        placeholder: "Enter your age",
        className: "",
        element: "input",
        type: "number",
        labelClassName: "input-wrapper",
    },

    lastVisit: {
        id: "lastVisit",
        name: "lastVisitDate",
        label: "Last visit",
        placeholder: "Enter last visit date",
        className: "",
        element: "input",
        type: "date",
        labelClassName: "input-wrapper",
    },

    search: {
        id: "searchCards",
        name: "cardsSearch",
        label: "Cards Search",
        placeholder: "Enter card info",
        className: "",
        element: "input",
        type: "text",
        labelClassName: "input-wrapper"
    }
}

export const configTextArea = {
    description: {
        id: "descrition",
        name: "description",
        label: "visit description",
        placeholder: "comment",
        element: "textarea",
    },

    heartRelatedDiseases: {
        id: "heartRelatedDiseases",
        name: "heartillnesses",
        label: "Heart related diseases",
        placeholder: "Enter heart related diseases",
        className: "",
        element: "textarea",
        type: "text",
        labelClassName: "input-wrapper",
    }
}

export const select = {
    doctor: {
        id: "doctor",
        options: [
            "Select Doctor",
            "Cardiologist",
            "Dentist",
            "Therapist"
        ],
        value: [
            "",
            "cardiologist",
            "dentist",
            "therapist"
        ],
        label: "Select doctor",
        name: "doctor",
        element: "select",
        required: true
    },

    priority: {
        id: "priority",
        options: [
            "Select priority",
            "High",
            "Normal",
            "Low"
        ],
        value: [
            "",
            "high",
            "normal",
            "low"
        ],
        label: "Select priority",
        name: "priority",
        element: "select",
        required: true
    },

    status: {
        id: "status",
        options: [
            "Select status",
            "finished",
            "in progress"
        ],
        value: [
            "",
            "finished",
            "in progress"
        ],
        label: "Select statys",
        name: "status",
        element: "select",
        required: false
    },

    updateDoctor: {
        id: "update-doctor",
        options: [
            "Select Doctor",
            "Cardiologist",
            "Dentist",
            "Therapist"
        ],
        value: [
            "",
            "cardiologist",
            "dentist",
            "therapist"
        ],
        label: "Select doctor",
        name: "doctor",
        element: "select"
    }
}

