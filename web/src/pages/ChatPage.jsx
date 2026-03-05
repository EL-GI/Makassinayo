import { useState } from 'react';

export default function ChatPage() {
  const [message, setMessage] = useState('');
  const [history, setHistory] = useState([]);

  const onSend = () => {
    if (!message.trim()) return;
    setHistory((prev) => [...prev, { role: 'user', text: message }, { role: 'ai', text: 'Réponse IA structurée (MVP)' }]);
    setMessage('');
  };

  return (
    <section>
      <h2>Chat principal</h2>
      <div className="chat-box">{history.map((item, i) => <p key={i}><b>{item.role}:</b> {item.text}</p>)}</div>
      <div className="chat-input-row">
        <input value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Écris ton message..." />
        <button onClick={onSend}>Envoyer</button>
      </div>
    </section>
  );
}
