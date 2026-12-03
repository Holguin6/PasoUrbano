import { useState } from 'react'

const namePattern =
  /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+(?:[ '-][A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)*$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[0-9]+$/

const initialFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  description: '',
}

function validateForm(values) {
  const errors = {}
  const firstName = values.firstName.trim()
  const lastName = values.lastName.trim()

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

  if (!values.email.trim()) {
    errors.email = 'Ingresa tu correo electrónico.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }

  if (!values.phone.trim()) {
    errors.phone = 'Ingresa tu teléfono.'
  } else if (!phonePattern.test(values.phone)) {
    errors.phone = 'El teléfono debe contener solo dígitos.'
  }

  if (!values.description.trim()) {
    errors.description = 'Describe tu consulta o proyecto.'
  }

  return errors
}

function ChatContacto() {
  const [formValues, setFormValues] = useState(initialFormValues)
  const [validationAttempted, setValidationAttempted] = useState(false)
  const [isValidated, setIsValidated] = useState(false)
  const errors = validationAttempted ? validateForm(formValues) : {}

  function handleChange(event) {
    const { name, value } = event.currentTarget
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))
    setIsValidated(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setValidationAttempted(true)
    setIsValidated(Object.keys(validateForm(formValues)).length === 0)
  }

  return (
    <section
      className="chat-contact-section"
      id="chat-contacto"
      aria-labelledby="chat-contact-title"
    >
      <h2 id="chat-contact-title">Chat y contacto</h2>
      <div className="contact-layout">
        <form className="contact-form" noValidate onSubmit={handleSubmit}>
          <div className="contact-name-row">
            <div className="form-field">
              <label htmlFor="contact-first-name">Nombre</label>
              <input
                autoComplete="given-name"
                id="contact-first-name"
                maxLength={20}
                name="firstName"
                onChange={handleChange}
                required
                type="text"
                value={formValues.firstName}
                aria-describedby={
                  errors.firstName ? 'contact-first-name-error' : undefined
                }
                aria-invalid={Boolean(errors.firstName)}
              />
              {errors.firstName && (
                <span
                  className="field-error"
                  id="contact-first-name-error"
                  role="alert"
                >
                  {errors.firstName}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-last-name">Apellidos</label>
              <input
                autoComplete="family-name"
                id="contact-last-name"
                maxLength={20}
                name="lastName"
                onChange={handleChange}
                required
                type="text"
                value={formValues.lastName}
                aria-describedby={
                  errors.lastName ? 'contact-last-name-error' : undefined
                }
                aria-invalid={Boolean(errors.lastName)}
              />
              {errors.lastName && (
                <span
                  className="field-error"
                  id="contact-last-name-error"
                  role="alert"
                >
                  {errors.lastName}
                </span>
              )}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="contact-email">Correo electrónico</label>
            <input
              autoComplete="email"
              id="contact-email"
              name="email"
              onChange={handleChange}
              required
              type="email"
              value={formValues.email}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && (
              <span
                className="field-error"
                id="contact-email-error"
                role="alert"
              >
                {errors.email}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-phone">Teléfono</label>
            <input
              autoComplete="tel"
              id="contact-phone"
              inputMode="numeric"
              name="phone"
              onChange={handleChange}
              pattern="[0-9]*"
              required
              type="tel"
              value={formValues.phone}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && (
              <span
                className="field-error"
                id="contact-phone-error"
                role="alert"
              >
                {errors.phone}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-description">
              Descripción de la consulta o del proyecto
            </label>
            <textarea
              id="contact-description"
              name="description"
              onChange={handleChange}
              required
              rows={5}
              value={formValues.description}
              aria-describedby={
                errors.description ? 'contact-description-error' : undefined
              }
              aria-invalid={Boolean(errors.description)}
            />
            {errors.description && (
              <span
                className="field-error"
                id="contact-description-error"
                role="alert"
              >
                {errors.description}
              </span>
            )}
          </div>

          <p className="form-note">
            La validación es local; por ahora, el formulario no envía datos a
            un servidor.
          </p>
          <button className="contact-submit" type="submit">
            Validar formulario
          </button>
          {isValidated && (
            <p className="form-success" role="status">
              Formulario validado correctamente
            </p>
          )}
        </form>

        <aside className="chat-panel" aria-labelledby="chat-panel-title">
          <h3 id="chat-panel-title">Chat con IA</h3>
          <div className="chat-placeholder" role="status">
            Espacio preparado para conectar el chat con IA.
          </div>
        </aside>
      </div>
    </section>
  )
}

export default ChatContacto
