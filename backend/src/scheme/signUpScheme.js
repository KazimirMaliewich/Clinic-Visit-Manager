const { object, string } = require('yup');
const isValidUAPhone = (value) => {
  if (!value) return false;

  const uaPhoneRegex = /^(?:\+380|380|0)(39|50|63|66|67|68|73|91|92|93|94|95|96|97|98|99)\d{7}$/;

  return uaPhoneRegex.test(value);
};

const signUpSchema = object({
  fullName: string()
    .required('Вкажіть ваше повне імʼя'),

  phoneNumber: string()
    .required('Вкажіть номер телефону')
    .test(
      'ua-phone',
      'Невірний формат українського номера',
      isValidUAPhone
    ),

  email: string()
    .required('Вкажіть email')
    .email('Невірний формат email'),

  password: string()
    .required('Вкажіть пароль')
    .min(8, 'Пароль має містити щонайменше 8 символів'),
});

module.exports = signUpSchema;