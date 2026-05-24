const { object, string } = require('yup');


const signUpSchema = object({


  email: string()
    .required('Вкажіть email')
    .email('Невірний формат email'),

  password: string()
    .required('Вкажіть пароль')
    .min(8, 'Пароль має містити щонайменше 8 символів'),
});

module.exports = signUpSchema;