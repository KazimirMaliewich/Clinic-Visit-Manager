const { object, string } = require('yup');

const visitCardSchema = object({
    fullName: string()
        .required('Вкажіть назву візиту'),
    visitGoal: string()
        .required('Вкажіть мету візиту'),
    description: string()
        .required('Вкажіть опис візиту')
})

module.exports = { visitCardSchema }