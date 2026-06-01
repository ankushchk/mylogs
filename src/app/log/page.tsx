'use client'

import { useState, useRef, useEffect } from 'react'
import { processLogAction } from './actions'

export default function LogPage() {
  const [isRecording, setIsRecording] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [status, setStatus] = useState<'idle' | 'listening' | 'processing' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [result, setResult] = useState<any>(null)
  const recognitionRef = useRef<any>(null)

  useEffect(() => {
    // Initialize Web Speech API
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = true

        recognitionRef.current.onstart = () => {
          setIsRecording(true)
          setStatus('listening')
          setMessage('listening...')
        }

        recognitionRef.current.onresult = (event: any) => {
          let currentTranscript = ''
          for (let i = event.resultIndex; i < event.results.length; ++i) {
            currentTranscript += event.results[i][0].transcript
          }
          setTranscript(currentTranscript)
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error', event.error)
          setIsRecording(false)
          setStatus('error')
          setMessage(`mic error: ${event.error}`)
        }

        recognitionRef.current.onend = () => {
          setIsRecording(false)
          // Let the user manually submit so they can review the transcript first
          if (status === 'listening') {
            setStatus('idle')
            setMessage('')
          }
        }
      } else {
        setMessage('voice recognition not supported in this browser. please type below.')
      }
    }
  }, [status])

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop()
    } else {
      setTranscript('')
      setResult(null)
      setStatus('idle')
      setMessage('')
      recognitionRef.current?.start()
    }
  }

  const handleSubmit = async (textToProcess: string = transcript) => {
    if (!textToProcess.trim()) return

    setStatus('processing')
    setMessage('analyzing log...')
    setResult(null)

    const res = await processLogAction(textToProcess)
    
    if (res.success) {
      setStatus('success')
      const summaries = res.data?.map((l: any) => l.summary).join(' & ') || ''
      setMessage(`logged: ${summaries}`)
      setResult(res.data)
      setTranscript('')
    } else {
      setStatus('error')
      setMessage(res.error || 'failed to process log')
    }
  }

  return (
    <div className="min-h-screen bg-black text-white font-mono p-8 max-w-2xl mx-auto flex flex-col items-center justify-center">
      
      <header className="w-full mb-16 text-center">
        <h1 className="text-2xl font-bold tracking-widest lowercase" style={{ fontVariant: 'small-caps' }}>
          universal log
        </h1>
        <p className="text-gray-400 text-sm mt-2">what did you eat or do today?</p>
      </header>

      {/* Big Mic Button */}
      <button 
        onClick={toggleRecording}
        disabled={status === 'processing'}
        className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
          isRecording 
            ? 'bg-red-600 animate-pulse scale-110 shadow-[0_0_40px_rgba(220,38,38,0.5)]' 
            : 'bg-white text-black hover:scale-105'
        } ${status === 'processing' ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        {isRecording ? (
          <span className="text-white text-3xl font-bold">■</span>
        ) : (
          <span className="text-3xl text-black">🎤</span>
        )}
      </button>

      <div className="h-8 mt-8 text-center text-sm tracking-wide">
        {status === 'listening' && <span className="text-red-400">{message}</span>}
        {status === 'processing' && <span className="text-yellow-400">{message}</span>}
        {status === 'success' && <span className="text-green-400">{message}</span>}
        {status === 'error' && <span className="text-red-500">{message}</span>}
      </div>

      <div className="w-full mt-12">
        <div className="relative">
          <textarea 
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="or type manually here..."
            className="w-full bg-[#0a0a0a] border border-gray-800 rounded-lg p-4 text-white font-mono text-sm focus:outline-none focus:border-white transition-colors h-32 resize-none pb-12"
          />
          {transcript && status !== 'processing' && status !== 'listening' && (
            <button 
              onClick={() => handleSubmit(transcript)}
              className="absolute bottom-4 right-4 bg-white text-black px-4 py-2 text-xs font-bold hover:bg-gray-200 transition-colors rounded"
            >
              LOG IT
            </button>
          )}
        </div>
      </div>

      {result && (
        <div className="w-full mt-8 border border-green-900 bg-green-950/20 p-6 rounded-lg text-sm">
          <h3 className="text-green-400 uppercase tracking-widest mb-4">successfully parsed & saved</h3>
          <pre className="text-gray-300 overflow-auto whitespace-pre-wrap">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

      <div className="mt-16">
        <a href="/dashboard" className="text-gray-500 hover:text-white underline text-sm transition-colors">
          ← back to dashboard
        </a>
      </div>
    </div>
  )
}
