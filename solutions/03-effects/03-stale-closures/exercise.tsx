import { useEffect, useEffectEvent, useState } from 'react'

export function ChatBox({ onSend }: { onSend: (message: string) => void }) {
  const [message, setMessage] = useState('')
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  function send() {
    if (!message.trim()) return
    onSend(message)
    setMessage('')
  }

  const onShortcut = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) send()
  })

  useEffect(() => {
    const handler = (e: KeyboardEvent) => onShortcut(e)
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div>
      <p>Open for {seconds}s</p>
      <input aria-label="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={send}>Send</button>
    </div>
  )
}

export default function Demo() {
  return <ChatBox onSend={(m) => alert(`Sent: ${m}`)} />
}
