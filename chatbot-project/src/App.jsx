import { useState, } from 'react'
import {ChatInput}  from './components/ChatInput'
import { ChatMessages } from './components/ChatMessages'
import './App.css'










function App() {
  const [chatMessages, setChatMessages] = useState([
    {

      message: 'hello chatbot',
      sender: 'user',
      id: 'id1'
    },
    {
      message: 'hello! how can i help you ?',
      sender: 'robot',
      id: 'id2'
    },
    {
      message: 'can you get me todays date?',
      sender: 'user',
      id: 'id3'
    },
    {
      message: 'Today is september 27',
      sender: 'robot',
      id: 'id4'
    }
  ]);

  // const [chatMessages,setChatMessages] = array;
  // const chatMessages = array[0];
  // const setChatMessages = array[1];
  return (
    <div className="app-container">
      {chatMessages.length === 0 ? <div className='nomessage'>Welcome to the chatbot project! Send a message using the textbox below</div> : <ChatMessages
        chatMessages={chatMessages}
      />}

      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  )


}

export default App
