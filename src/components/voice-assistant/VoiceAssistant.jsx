import React, { useEffect, useRef, useState } from 'react'
import { BsMicFill, BsStopFill } from 'react-icons/bs'
import './voice-assistant.css'

const knowledgeAnswers = [
  {
    patterns: ['hello', 'hi', 'hey'],
    answer: "Hello. I'm Kundan Sharma's portfolio assistant. Ask me about his experience, frontend and backend stack, AI and agentic systems, projects, resume, or contact details.",
  },
  {
    patterns: ['name', 'who are you', 'who is kundan'],
    answer: 'I am the portfolio assistant for Kundan Sharma, a Full Stack Developer.',
  },
  {
    patterns: ['experience', 'working', 'years', 'background'],
    answer: 'Kundan has 3 plus years of working experience across frontend, backend, database, and agentic AI development. He works across React and Next.js interfaces, Python and Node.js services, and PostgreSQL-backed systems.',
  },
  {
    patterns: ['ai', 'llm', 'large language', 'agentic', 'langgraph', 'agent'],
    answer: 'Kundan builds agentic AI systems with Python, FastAPI, LangGraph, Pydantic v2, streaming responses, and typed tool-oriented workflows. His experience also includes LLM integration, retrieval patterns, prompt boundaries, structured output, and vector search with pgvector.',
  },
  {
    patterns: ['rag', 'retrieval', 'vector', 'pgvector', 'postgres'],
    answer: 'His applied AI stack includes RAG-style retrieval, Postgres with pgvector, psycopg database access, Pydantic-validated boundaries, and structured run data. JobFit is a practical example of typed extraction and streaming agent progress.',
  },
  {
    patterns: ['fastapi', 'python', 'pydantic', 'stream'],
    answer: 'Kundan uses Python 3.12, FastAPI, LangGraph, Pydantic v2, psycopg, and pgvector for the agent side. The design uses typed node inputs and outputs, Server-Sent Events, structured errors, and run-step tracking.',
  },
  {
    patterns: ['skill', 'technology', 'tech stack', 'technologies'],
    answer: 'Kundan works across JavaScript, TypeScript, HTML, CSS, Tailwind, Bootstrap, React, Next.js, Angular, Node.js, SQL, MySQL, Python, PostgreSQL, MongoDB, Express.js, FastAPI, LangGraph, LLM workflows, RAG, and pgvector.',
  },
  {
    patterns: ['service', 'offer', 'what can he do'],
    answer: 'Kundan offers frontend development with React and Next.js, responsive Tailwind layouts, state management, API integration, testing, serverless AWS work, database implementation, monitoring, and security practices.',
  },
  {
    patterns: ['project', 'portfolio', 'work'],
    answer: 'The portfolio section shows featured project work including a modern e-commerce platform, an AI-powered task manager, and a social media analytics dashboard.',
  },
  {
    patterns: ['jobfit', 'assistant', 'jd', 'job description'],
    answer: 'JobFit is an agentic job description assistant in this portfolio. It streams extraction progress and is designed to turn untrusted job description text into structured career information.',
  },
  {
    patterns: ['resume', 'cv', 'download'],
    answer: 'You can download or open Kundan Sharma’s resume from the resume card in the hero section or from the Download CV button.',
  },
  {
    patterns: ['contact', 'email', 'reach', 'hire'],
    answer: 'You can contact Kundan through the contact form, by email at sharmakundan227 at gmail dot com, or through the available WhatsApp and Messenger links.',
  },
]

const suggestedPrompts = [
  'What technologies do you know?',
  'Tell me about AI and LLM work',
  'Explain LangGraph and JobFit',
  'What projects are shown here?',
  'How can I contact Kundan?',
]

const getAnswer = (question) => {
  const normalized = question.toLowerCase().trim()
  const match = knowledgeAnswers.find(({ patterns }) =>
    patterns.some((pattern) => normalized.includes(pattern)),
  )

  if (match) return match.answer

  return 'I can tell you about Kundan’s experience, skills, projects, JobFit, resume, services, or contact details. Please ask one of those topics.'
}

const VoiceAssistant = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi. I can help you explore Kundan’s experience, AI systems, software stack, projects, resume, and contact details.',
    },
  ])
  const [status, setStatus] = useState('Ready')
  const recognitionRef = useRef(null)
  const conversationRef = useRef(null)
  const utteranceRef = useRef(null)

  useEffect(() => {
    if (conversationRef.current) {
      conversationRef.current.scrollTop = conversationRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    return () => {
      if (recognitionRef.current) recognitionRef.current.abort()
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [])

  const speak = (text) => {
    if (!('speechSynthesis' in window)) {
      setStatus('Text only')
      return
    }

    window.speechSynthesis.cancel()

    const voices = window.speechSynthesis.getVoices()
    const femaleVoiceNames = /samantha|victoria|zira|jenny|aria|ava|karen|susan|female|google uk english female|microsoft.*female/i
    const preferredVoice = voices.find((voice) => femaleVoiceNames.test(`${voice.name} ${voice.voiceURI}`))
      || voices.find((voice) => /en/i.test(voice.lang) && !/male/i.test(`${voice.name} ${voice.voiceURI}`))

    const utterance = new SpeechSynthesisUtterance(text)
    utteranceRef.current = utterance
    if (preferredVoice) utterance.voice = preferredVoice
    utterance.lang = preferredVoice?.lang || 'en-US'
    utterance.rate = 0.92
    utterance.pitch = 1.08
    utterance.volume = 1

    utterance.onend = () => {
      utteranceRef.current = null
      setStatus('Ready')
    }

    utterance.onerror = () => {
      utteranceRef.current = null
      setStatus('Text only')
    }

    window.speechSynthesis.speak(utterance)
  }

  const respond = (text) => {
    const cleanText = text.trim()
    if (!cleanText) return

    setQuestion(cleanText)
    const response = getAnswer(cleanText)
    setMessages((current) => [
      ...current,
      { role: 'user', text: cleanText },
      { role: 'assistant', text: response },
    ])
    setStatus('Speaking')
    speak(response)
  }

  const closeAssistant = () => {
    if (recognitionRef.current) {
      recognitionRef.current.abort()
      recognitionRef.current = null
    }

    if ('speechSynthesis' in window) {
      if (utteranceRef.current) {
        utteranceRef.current.onend = null
        utteranceRef.current.onerror = null
      }
      window.speechSynthesis.cancel()
    }

    utteranceRef.current = null
    setIsListening(false)
    setStatus('Ready')
    setIsOpen(false)
  }

  const toggleListening = () => {
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop()
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      setStatus('Voice input is not supported in this browser')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.lang = 'en-US'
    recognition.interimResults = true
    recognition.continuous = false

    recognition.onstart = () => {
      setIsListening(true)
      setStatus('Listening')
    }

    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join('')
      setQuestion(transcript)

      if (event.results[event.results.length - 1].isFinal) {
        respond(transcript)
      }
    }

    recognition.onerror = (event) => {
      setIsListening(false)
      setStatus(event.error === 'not-allowed' ? 'Microphone permission denied' : 'Could not hear that')
    }

    recognition.onend = () => {
      setIsListening(false)
      if (status === 'Listening') setStatus('Ready')
    }

    recognitionRef.current = recognition
    recognition.start()
  }

  return (
    <aside className={`voice-assistant ${isOpen ? 'is-open' : ''}`} aria-label="Portfolio voice assistant">
      {isOpen && (
        <div className="voice-assistant__panel">
          <div className="voice-assistant__head">
            <div>
              <span>Portfolio assistant</span>
              <strong>{status}</strong>
            </div>
            <button type="button" onClick={closeAssistant} aria-label="Close voice assistant">×</button>
          </div>

          <div ref={conversationRef} className="voice-assistant__conversation" aria-live="polite">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`voice-assistant__message voice-assistant__message--${message.role}`}
              >
                <span className="voice-assistant__sender">
                  {message.role === 'assistant' ? 'Kundan AI' : 'You'}
                </span>
                <div className="voice-assistant__body">{message.text}</div>
              </div>
            ))}
          </div>

          <div className="voice-assistant__crumbs" aria-label="Suggested questions">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => respond(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            className="voice-assistant__text"
            onSubmit={(event) => {
              event.preventDefault()
              respond(question)
            }}
          >
            <label htmlFor="assistant-question">Ask a text question</label>
            <input
              id="assistant-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask about Kundan"
            />
            <button type="submit" className="btn">Ask</button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="voice-assistant__trigger"
        onClick={() => {
          if (!isOpen) {
            setIsOpen(true)
          } else {
            toggleListening()
          }
        }}
        aria-label={isListening ? 'Stop listening' : 'Open voice assistant'}
      >
        {isListening ? <BsStopFill /> : <BsMicFill />}
      </button>
    </aside>
  )
}

export default VoiceAssistant
