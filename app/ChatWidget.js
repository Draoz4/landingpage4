'use client'

import { useEffect, useRef, useState } from 'react'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const messagesRef = useRef(null)
  const inputRef = useRef(null)
  const chatIdRef = useRef(null)

  const WEBHOOK_URL = 'https://n8n.nutricove.co/webhook/covexall-rag'

  useEffect(() => {
    let id = sessionStorage.getItem('cx_session_id')
    if (!id) {
      id = 'cx-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6)
      sessionStorage.setItem('cx_session_id', id)
    }
    chatIdRef.current = id
  }, [])

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight
    }
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  const handleToggle = () => {
    const opening = !isOpen
    setIsOpen(opening)
    if (opening && messages.length === 0) {
      setMessages([{
        type: 'bot',
        text: "Hey! 👋 Welcome to Covexall. I'm here to help you find the right sanitary and disinfection products for your needs.\n\nAre you looking to solve a specific cleaning challenge, or exploring what's out there?"
      }])
    }
  }

  const formatMessage = (text) => {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>')
  }

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || isSending) return

    setMessages(prev => [...prev, { type: 'user', text }])
    setInput('')
    setIsSending(true)
    setMessages(prev => [...prev, { type: 'typing' }])

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, chatId: chatIdRef.current })
      })
      const data = await res.json()
      const reply = data.output || data.text || data.response || data.message || "Sorry, I didn't get a response. Try again."
      setMessages(prev => prev.filter(m => m.type !== 'typing').concat({ type: 'bot', text: reply }))
    } catch (err) {
      setMessages(prev => prev.filter(m => m.type !== 'typing').concat({ type: 'bot', text: 'Something went wrong. Please try again in a moment.' }))
    }

    setIsSending(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <>
      <button
        id="cx-toggle"
        className={isOpen ? 'open' : ''}
        onClick={handleToggle}
        aria-label="Open chat"
      >
        <svg className="chat-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <svg className="close-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </button>

      <div id="cx-window" className={isOpen ? 'visible' : ''}>
        <div id="cx-header">
          <h2>Covexall</h2>
          <p>Sanitary &amp; Disinfection Products</p>
        </div>
        <div id="cx-messages" ref={messagesRef}>
          {messages.map((msg, i) => {
            if (msg.type === 'typing') {
              return (
                <div key={i} className="cx-typing">
                  <span></span><span></span><span></span>
                </div>
              )
            }
            return (
              <div
                key={i}
                className={`cx-msg ${msg.type}`}
                dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
              />
            )
          })}
        </div>
        <div id="cx-input-area">
          <textarea
            ref={inputRef}
            id="cx-input"
            rows="1"
            placeholder="Type a message..."
            autoComplete="off"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button id="cx-send" onClick={sendMessage} disabled={isSending} aria-label="Send">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
        <div id="cx-footer">Powered by <a href="https://nutricove.co" target="_blank" rel="noopener">NutriCove</a></div>
      </div>
    </>
  )
}
