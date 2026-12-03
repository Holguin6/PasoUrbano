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
      entry.sender === 'user' &&
      typeof entry.text === 'string',
  )

  return {
    messages,
    error:
      messages.length === parsedHistory.length
        ? ''
        : 'Se omitieron mensajes guardados con un formato no válido.',
  }
}

function ChatIA() {
  const [storedHistory] = useState(readChatHistory)
  const [message, setMessage] = useState('')
  const [history, setHistory] = useState(storedHistory.messages)
  const [storageError, setStorageError] = useState(storedHistory.error)

  function handleSubmit(event) {
    event.preventDefault()
    const text = message.trim()

    if (!text) {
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

    try {
      window.localStorage.setItem(
        CHAT_HISTORY_KEY,
        JSON.stringify(updatedHistory),
      )
      setStorageError('')
    } catch (error) {
      setStorageError(getStorageError(error, 'guardar'))
    }
  }

  return (
    <aside className="chat-panel" aria-labelledby="chat-panel-title">
      <h3 id="chat-panel-title">Chat con IA</h3>
      <p className="chat-connection-status" role="status">
        Conexión con IA pendiente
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
                <strong>Tú</strong>
                <p>{entry.text}</p>
              </li>
            ))}
          </ol>
        )}
      </div>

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
        />
        <button
          className="contact-submit"
          type="submit"
          disabled={!message.trim()}
        >
          Enviar
        </button>
      </form>
    </aside>
  )
}

export default ChatIA
