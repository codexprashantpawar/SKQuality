'use client'

import { useState } from 'react'
import { MessageCircle, ChevronDown, Send, X, MessageSquare } from 'lucide-react'

interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
}

const faqItems: FAQItem[] = [
  {
    id: '1',
    category: 'General',
    question: 'What is a home inspection?',
    answer: 'A home inspection is a comprehensive visual examination of a property&apos;s physical structure, systems, and components. Our inspectors evaluate electrical systems, plumbing, HVAC, roof, foundation, and more to identify defects or maintenance needs.'
  },
  {
    id: '2',
    category: 'General',
    question: 'How long does an inspection take?',
    answer: 'Typically, a home inspection takes 2-4 hours depending on the property size. Our thorough process ensures we don&apos;t miss any important details.'
  },
  {
    id: '3',
    category: 'Services',
    question: 'What is snagging inspection?',
    answer: 'Snagging inspection identifies construction defects and incomplete work in new properties before possession. We check finishing quality, workmanship, and compliance with standards.'
  },
  {
    id: '4',
    category: 'Services',
    question: 'What is de-snagging?',
    answer: 'De-snagging involves correcting identified defects and completing unfinished work in a new property. After our snagging report, builders address issues before you take possession.'
  },
  {
    id: '5',
    category: 'Pricing',
    question: 'How much does an inspection cost?',
    answer: 'Pricing depends on property size and type. Contact us for a customized quote. We offer competitive rates for professional, thorough inspections.'
  },
  {
    id: '6',
    category: 'Process',
    question: 'What happens after the inspection?',
    answer: 'You receive a detailed report with photos and findings. Our inspector can explain results. You use this information to negotiate repairs or make informed property decisions.'
  },
  {
    id: '7',
    category: 'Booking',
    question: 'How do I book an inspection?',
    answer: 'Contact us via phone, WhatsApp, or our website. Provide property details and preferred inspection date. We&apos;ll confirm availability and send you inspection details.'
  },
  {
    id: '8',
    category: 'General',
    question: 'Are you certified?',
    answer: 'Yes, our inspector is BE Civil qualified with thermography certification. We maintain professional standards for all inspections.'
  },
]

export function FAQChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ type: 'user' | 'bot', text: string }>>([
    { type: 'bot', text: 'Hello! I&apos;m the SK Quality Home Inspection assistant. Ask me anything about our services, inspections, pricing, or booking. How can I help?' }
  ])
  const [input, setInput] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = Array.from(new Set(faqItems.map(item => item.category)))

  const handleSend = () => {
    if (!input.trim()) return

    // Add user message
    setMessages(prev => [...prev, { type: 'user', text: input }])

    // Find matching FAQ
    const query = input.toLowerCase()
    let response = 'I didn\'t quite understand that. Try asking about our services, pricing, inspection process, or how to book.'

    const matchedFAQ = faqItems.find(item =>
      item.question.toLowerCase().includes(query) ||
      item.answer.toLowerCase().includes(query) ||
      query.includes(item.question.toLowerCase().split(' ')[0])
    )

    if (matchedFAQ) {
      response = matchedFAQ.answer
    }

    // Add bot response
    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'bot', text: response }])
    }, 300)

    setInput('')
  }

  const handleQuickQuestion = (question: string) => {
    setMessages(prev => [...prev, { type: 'user', text: question }])

    const matchedFAQ = faqItems.find(item => item.question === question)
    if (matchedFAQ) {
      setTimeout(() => {
        setMessages(prev => [...prev, { type: 'bot', text: matchedFAQ.answer }])
      }, 300)
    }
  }

  return (
    <>
      {/* Chatbot Button - Blue for distinction */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-6 z-40 w-14 h-14 rounded-full bg-blue-500 text-white shadow-2xl hover:shadow-3xl hover:scale-125 transition-all flex items-center justify-center group animate-pulse-slow"
        style={{ bottom: '68px' }}
        title="Chat with us"
      >
        <MessageSquare size={26} />
        <span className="absolute right-full mr-4 bg-brand-charcoal text-white px-4 py-2 rounded-lg whitespace-nowrap text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
          AI Chat
        </span>
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-48 right-6 z-50 w-96 h-96 bg-white rounded-2xl shadow-2xl border border-border flex flex-col animate-fade-in-up">
          {/* Header - Blue for AI Chat */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare size={20} />
              <div>
                <h3 className="font-bold">AI Chat Support</h3>
                <p className="text-xs opacity-90">Ask anything about inspections</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:opacity-70 transition-opacity"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`animate-fade-in-up flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs px-4 py-2 rounded-lg ${
                    msg.type === 'user'
                      ? 'bg-primary text-white rounded-br-none'
                      : 'bg-gray-100 text-foreground rounded-bl-none'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Questions */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-border space-y-2 max-h-32 overflow-y-auto">
              <p className="text-xs font-medium text-gray-500">Common Questions:</p>
              {faqItems.slice(0, 3).map(faq => (
                <button
                  key={faq.id}
                  onClick={() => handleQuickQuestion(faq.question)}
                  className="w-full text-left text-xs px-2 py-1 bg-secondary hover:bg-primary hover:text-white rounded transition-colors"
                >
                  {faq.question}
                </button>
              ))}
            </div>
          )}

          {/* Input Area */}
          <div className="border-t border-border p-3 flex gap-2">
            <input
              type="text"
              placeholder="Ask anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 px-3 py-2 border border-border rounded-lg focus:outline-none focus:border-primary text-sm"
            />
            <button
              onClick={handleSend}
              className="bg-primary hover:bg-primary/90 text-white p-2 rounded-lg transition-colors"
            >
              <Send size={16} />
            </button>
          </div>

          {/* WhatsApp CTA */}
          <div className="border-t border-border p-3 bg-gray-50 rounded-b-2xl">
            <a
              href="https://wa.me/919168731765"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full px-3 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors text-sm font-medium"
            >
              <MessageCircle size={16} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  )
}
