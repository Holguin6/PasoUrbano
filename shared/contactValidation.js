const namePattern =
  /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[0-9]+$/

export function validateContact(values) {
  const formValues =
    values && typeof values === 'object' && !Array.isArray(values)
      ? values
      : {}
  const errors = {}
  const firstName =
    typeof formValues.firstName === 'string' ? formValues.firstName.trim() : ''
  const lastName =
    typeof formValues.lastName === 'string' ? formValues.lastName.trim() : ''
  const email =
    typeof formValues.email === 'string' ? formValues.email.trim() : ''
  const phone = typeof formValues.phone === 'string' ? formValues.phone : ''
  const description =
    typeof formValues.description === 'string'
      ? formValues.description.trim()
      : ''

  if (!firstName) {
    errors.firstName = 'Ingresa tu nombre.'
  } else if (firstName.length > 20) {
    errors.firstName = 'El nombre admite un máximo de 20 caracteres.'
  } else if (!namePattern.test(firstName)) {
    errors.firstName = 'Usa solo letras, espacios, guiones o apóstrofos.'
  }

  if (!lastName) {
    errors.lastName = 'Ingresa tus apellidos.'
  } else if (lastName.length > 20) {
    errors.lastName = 'Los apellidos admiten un máximo de 20 caracteres.'
  } else if (!namePattern.test(lastName)) {
    errors.lastName = 'Usa solo letras, espacios, guiones o apóstrofos.'
  }

  if (!email) {
    errors.email = 'Ingresa tu correo electrónico.'
  } else if (!emailPattern.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }

  if (!phone.trim()) {
    errors.phone = 'Ingresa tu teléfono.'
  } else if (!phonePattern.test(phone)) {
    errors.phone = 'El teléfono debe contener solo dígitos.'
  }

  if (!description) {
    errors.description = 'Describe tu consulta o proyecto.'
  }

  return errors
}
