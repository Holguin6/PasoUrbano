import { randomUUID } from 'node:crypto'
import { appendFile, mkdir } from 'node:fs/promises'
import { createServer } from 'node:http'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { GoogleGenAI } from '@google/genai'
import { validateContact } from '../shared/contactValidation.js'

const HOST = '127.0.0.1'
const PORT = 3001
const MAX_BODY_BYTES = 32 * 1024
const CONTACT_REQUESTS_FILE = join(
  dirname(fileURLToPath(import.meta.url)),
  'data',
  'solicitudes.jsonl',
)
const SYSTEM_INSTRUCTION = [
  'Eres el asistente de calzado de Paso Urbano.',
  'Responde siempre en español, de forma breve y útil, y mantente en temas de calzado.',
  'No inventes productos, precios, existencias, tallas disponibles ni características del catálogo.',
  'Si faltan datos confirmados del catálogo, dilo claramente y sugiere contactar al equipo.',
].join(' ')

const apiKey = process.env.GEMINI_API_KEY?.trim()
const model = process.env.GEMINI_MODEL?.trim()

if (!apiKey) {
  throw new Error('Falta GEMINI_API_KEY. Configúrala en el archivo .env.')
}

if (!model) {
  throw new Error('Falta GEMINI_MODEL. Configúrala en el archivo .env.')
}

const genAI = new GoogleGenAI({ apiKey })

class RequestError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

function sendJson(response, status, data) {
  response.writeHead(status, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
  })
  response.end(JSON.stringify(data))
}

async function readJsonBody(request) {
  const chunks = []
  let bytesRead = 0

  for await (const chunk of request) {
    bytesRead += chunk.length
    if (bytesRead > MAX_BODY_BYTES) {
      throw new RequestError(413, 'La solicitud excede el tamaño permitido.')
    }
    chunks.push(chunk)
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'))
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new RequestError(400, 'El cuerpo de la solicitud no es JSON válido.')
    }
    throw error
  }
}

function getMessages(body) {
  if (!body || !Array.isArray(body.messages)) {
    throw new RequestError(400, 'Envía un historial de mensajes válido.')
  }

  const messages = body.messages.slice(-6).map((message) => {
    if (
      !message ||
      !['user', 'assistant'].includes(message.sender) ||
      typeof message.text !== 'string' ||
      !message.text.trim()
    ) {
      throw new RequestError(400, 'El historial contiene un mensaje no válido.')
    }

    return {
      sender: message.sender,
      text: message.text.trim(),
    }
  })

  if (
    messages.length === 0 ||
    messages[messages.length - 1].sender !== 'user'
  ) {
    throw new RequestError(400, 'El último mensaje debe ser del usuario.')
  }

  return messages
}

function toInteractionInput(messages) {
  return messages.map(({ sender, text }) => ({
    type: sender === 'user' ? 'user_input' : 'model_output',
    content: [{ type: 'text', text }],
  }))
}

const server = createServer(async (request, response) => {
  const pathname = request.url?.split('?')[0]

  if (pathname === '/api/contacto') {
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST')
      sendJson(response, 405, { error: 'Este endpoint solo acepta POST.' })
      return
    }

    try {
      const body = await readJsonBody(request)
      const fieldErrors = validateContact(body)
      if (Object.keys(fieldErrors).length > 0) {
        sendJson(response, 400, {
          error: 'Revisa los campos del formulario.',
          fieldErrors,
        })
        return
      }

      const contact = {
        firstName: body.firstName.trim(),
        lastName: body.lastName.trim(),
        email: body.email.trim(),
        phone: body.phone,
        description: body.description.trim(),
      }
      const record = {
        id: randomUUID(),
        fecha: new Date().toISOString(),
        ...contact,
      }

      await mkdir(dirname(CONTACT_REQUESTS_FILE), { recursive: true })
      await appendFile(
        CONTACT_REQUESTS_FILE,
        `${JSON.stringify(record)}\n`,
        'utf8',
      )

      sendJson(response, 201, {
        saved: true,
        message: 'Tu solicitud se guardó correctamente',
      })
    } catch (error) {
      if (error instanceof RequestError) {
        sendJson(response, error.status, { error: error.message })
        return
      }

      console.error('Contact request could not be saved:', {
        name: error instanceof Error ? error.name : 'UnknownError',
      })
      sendJson(response, 500, {
        error: 'No se pudo guardar la solicitud. Intenta de nuevo.',
      })
    }
    return
  }

  if (pathname !== '/api/chat') {
    sendJson(response, 404, { error: 'Ruta no encontrada.' })
    return
  }

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST')
    sendJson(response, 405, { error: 'Este endpoint solo acepta POST.' })
    return
  }

  try {
    const body = await readJsonBody(request)
    const messages = getMessages(body)
    let interaction

    try {
      interaction = await genAI.interactions.create({
        model,
        system_instruction: SYSTEM_INSTRUCTION,
        input: toInteractionInput(messages),
      })
    } catch (error) {
      console.error('Gemini Interactions request failed:', {
        name: error instanceof Error ? error.name : 'UnknownError',
      })
      sendJson(response, 502, {
        error: 'No se pudo obtener una respuesta de Gemini. Intenta de nuevo.',
      })
      return
    }

    const reply = interaction.output_text?.trim()
    if (!reply) {
      sendJson(response, 502, {
        error: 'Gemini no devolvió una respuesta de texto. Intenta de nuevo.',
      })
      return
    }

    sendJson(response, 200, { reply })
  } catch (error) {
    if (error instanceof RequestError) {
      sendJson(response, error.status, { error: error.message })
      return
    }

    console.error('Chat endpoint failed:', {
      name: error instanceof Error ? error.name : 'UnknownError',
    })
    sendJson(response, 500, {
      error: 'Ocurrió un error al procesar el mensaje.',
    })
  }
})

server.listen(PORT, HOST, () => {
  console.log(`Chat API escuchando en http://${HOST}:${PORT}`)
})
