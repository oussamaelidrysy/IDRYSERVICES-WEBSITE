import { useState } from 'react'
import { ChatInput } from './components/ChatInput'
import ChatMessages from './components/ChatMessages'
import './App.css'


      


      function App() {
  const [chatMessages, setChatMessages] = useState([]);

  const hasMessages = chatMessages.length > 0;

  return (
    <div className="chat-App" style={{
      justifyContent: hasMessages ? 'flex-end' : 'center',
      height: '100vh'
    }}>
      {hasMessages && (
        <ChatMessages chatMessages={chatMessages} />
      )}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
          marginBottom: hasMessages ? '30px' : '0'
        }}
      >
        <ChatInput
          chatMessages={chatMessages}
          setChatMessages={setChatMessages}
        />
      </div>
    </div>
  );
}

export default App
