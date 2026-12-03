import { useState } from 'react'
import { validateContact } from '../../shared/contactValidation.js'
import ChatIA from './ChatIA'

const initialFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  description: '',
}

function ChatContacto() {
  const [formValues, setFormValues] = useState(initialFormValues)
  const [validationAttempted, setValidationAttempted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [requestError, setRequestError] = useState('')
  const errors = validationAttempted ? validateContact(formValues) : {}

  function handleChange(event) {
    const { name, value } = event.currentTarget
    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }))
    setIsSaved(false)
    setRequestError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setValidationAttempted(true)
    if (Object.keys(validateContact(formValues)).length > 0) {
      return
    }

    setIsSubmitting(true)
    setIsSaved(false)
    setRequestError('')

    try {
      let response
      try {
        response = await fetch('/api/contacto', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formValues),
        })
      } catch {
        throw new Error(
          'No fue posible conectar con el servidor. Intenta de nuevo.',
        )
      }

      let result
      try {
        result = await response.json()
      } catch {
        throw new Error('El servidor devolvió una respuesta no válida.')
      }

      if (
        !result ||
        typeof result !== 'object' ||
        response.status !== 201 ||
        result.saved !== true
      ) {
        throw new Error(
          result && typeof result.error === 'string'
            ? result.error
            : 'No se pudo guardar la solicitud. Intenta de nuevo.',
        )
      }

      setIsSaved(true)
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : 'No se pudo guardar la solicitud. Intenta de nuevo.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className="chat-contact-section"
      id="chat-contacto"
      aria-labelledby="chat-contact-title"
    >
      <h2 id="chat-contact-title">Chat y contacto</h2>
      <div className="contact-layout">
        <form
          aria-busy={isSubmitting}
          className="contact-form"
          noValidate
          onSubmit={handleSubmit}
        >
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
            Las solicitudes se guardan localmente para esta demostración. El
            formulario no envía correos.
          </p>
          <button
            className="contact-submit"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Guardando…' : 'Enviar solicitud'}
          </button>
          {requestError && (
            <p className="chat-request-error" role="alert">
              {requestError}
            </p>
          )}
          {isSaved && (
            <p className="form-success" role="status">
              Tu solicitud se guardó correctamente
            </p>
          )}
        </form>

        <ChatIA />
      </div>
    </section>
  )
}

export default ChatContacto
