import { useState } from 'react'

const CHAT_HISTORY_KEY = 'paso-urbano-chat-history'

function getStorageError(error, operation) {
  if (
    error &&
    (error.name === 'SecurityError' || error.name === 'QuotaExceededError')
  ) {
    return `El navegador no permitió ${operation} el historial del chat.`
  }

  throw error
}

function readChatHistory() {
  if (typeof window === 'undefined') {
    return { messages: [], error: '' }
  }

  let storedHistory

  try {
    storedHistory = window.localStorage.getItem(CHAT_HISTORY_KEY)
  } catch (error) {
    return {
      messages: [],
      error: getStorageError(error, 'recuperar'),
    }
  }

  if (!storedHistory) {
    return { messages: [], error: '' }
  }

  let parsedHistory
  try {
    parsedHistory = JSON.parse(storedHistory)
  } catch (error) {
    if (error instanceof SyntaxError) {
      return {
        messages: [],
        error: 'El historial guardado del chat no tiene un formato válido.',
      }
    }

    throw error
  }

  if (!Array.isArray(parsedHistory)) {
    return {
      messages: [],
      error: 'El historial guardado del chat no tiene el formato esperado.',
    }
  }

  const messages = parsedHistory.filter(
    (entry) =>
      entry &&
      typeof entry.id === 'string' &&
      (entry.sender === 'user' || entry.sender === 'assistant') &&
      typeof entry.text === 'string' &&
      entry.text.trim(),
  )

  return {
    messages,
    error:
      messages.length === parsedHistory.length
        ? ''
        : 'Se omitieron mensajes guardados con un formato no válido.',
  }
}

function saveChatHistory(messages) {
  try {
    window.localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages))
    return ''
  } catch (error) {
    return getStorageError(error, 'guardar')
  }
}

function ChatIA() {
  const [storedHistory] = useState(readChatHistory)
  const [message, setMessage] = useState('')
  const [history, setHistory] = useState(storedHistory.messages)
  const [storageError, setStorageError] = useState(storedHistory.error)
  const [requestError, setRequestError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    const text = message.trim()

    if (!text || isLoading) {
      return
    }

    const updatedHistory = [
      ...history,
      {
        id: `${Date.now()}-${history.length}`,
        sender: 'user',
        text,
      },
    ]
    setHistory(updatedHistory)
    setMessage('')
    setRequestError('')
    setStorageError(saveChatHistory(updatedHistory))

    setIsLoading(true)
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedHistory.slice(-6).map(({ sender, text }) => ({
            sender,
            text,
          })),
        }),
      })

      let responseData
      try {
        responseData = await response.json()
      } catch (error) {
        if (error instanceof SyntaxError) {
          throw new Error('El servidor devolvió una respuesta no válida.')
        }
        throw error
      }

      if (!responseData || typeof responseData !== 'object') {
        throw new Error('El servidor devolvió una respuesta no válida.')
      }

      if (!response.ok) {
        throw new Error(
          typeof responseData.error === 'string'
            ? responseData.error
            : 'No se pudo obtener una respuesta de Gemini.',
        )
      }

      if (typeof responseData.reply !== 'string' || !responseData.reply.trim()) {
        throw new Error('Gemini devolvió una respuesta vacía.')
      }

      const completedHistory = [
        ...updatedHistory,
        {
          id: `${Date.now()}-${updatedHistory.length}`,
          sender: 'assistant',
          text: responseData.reply.trim(),
        },
      ]
      setHistory(completedHistory)
      setStorageError(saveChatHistory(completedHistory))
    } catch (error) {
      setRequestError(
        error instanceof Error
          ? error.message
          : 'No se pudo conectar con el asistente de Paso Urbano.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <aside
      className="chat-panel"
      aria-labelledby="chat-panel-title"
      aria-busy={isLoading}
    >
      <h3 id="chat-panel-title">Chat con IA</h3>
      <p className="chat-connection-status" role="status">
        {isLoading
          ? 'Gemini está respondiendo…'
          : 'Asistente de calzado con Gemini'}
      </p>

      <div
        className="chat-conversation"
        role="log"
        aria-label="Conversación"
        aria-live="polite"
      >
        {history.length === 0 ? (
          <p className="chat-empty-state">Aún no hay mensajes.</p>
        ) : (
          <ol className="chat-messages">
            {history.map((entry) => (
              <li className="chat-message" key={entry.id}>
                <strong>
                  {entry.sender === 'assistant' ? 'Paso Urbano' : 'Tú'}
                </strong>
                <p>{entry.text}</p>
              </li>
            ))}
          </ol>
        )}
      </div>

      {requestError && (
        <p className="chat-request-error" role="alert">
          {requestError}
        </p>
      )}
      {storageError && (
        <p className="chat-storage-error" role="alert">
          {storageError}
        </p>
      )}

      <form className="chat-compose" onSubmit={handleSubmit}>
        <label htmlFor="chat-message">Mensaje</label>
        <textarea
          id="chat-message"
          onChange={(event) => setMessage(event.currentTarget.value)}
          rows={3}
          value={message}
          disabled={isLoading}
        />
        <button
          className="contact-submit"
          type="submit"
          disabled={!message.trim() || isLoading}
        >
          {isLoading ? 'Enviando…' : 'Enviar'}
        </button>
      </form>
    </aside>
  )
}

export default ChatIA
