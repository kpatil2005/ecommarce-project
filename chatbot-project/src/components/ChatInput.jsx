import { useState } from 'react'
import LodingImage from '../assets/loading-spinner.gif'
import { Chatbot } from 'supersimpledev';
import './ChatInput.css';

export function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState('');
    function saveInputText(event) {
        setInputText(event.target.value)
    }

    function press(event) {
        if (event.key === 'Enter') {
            sendMessage();
        }
        else if (event.key === 'Escape') {
            setInputText('')
        }
    }
    async function sendMessage() {


        setInputText('')

        const newChatMessages = [

            ...chatMessages,
            {
                message: inputText,
                sender: 'user',
                id: crypto.randomUUID()

            },
            {
                message: <img src={LodingImage} className="loading-spinner" />,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ];

        setChatMessages(newChatMessages);
        setInputText('');






        const response = await Chatbot.getResponseAsync(inputText);
        setChatMessages([


            ...newChatMessages.slice(0, newChatMessages.length - 1),
            {
                message: response,
                sender: 'robot',
                id: crypto.randomUUID()
            }
        ]);


    }

    function clearMessages() {
        setChatMessages([]);

       
    }
    return (
        <div className="chat-input-container">
            <input
                placeholder="send a message to chatbot"
                size="30"
                onChange={saveInputText}
                value={inputText}
                onKeyDown={press}
                className='chat-input'
            />
            <button
                onClick={sendMessage}
                className="send-button"
            >sent</button>
            <button
                onClick={clearMessages}
                className="clear-button"
            >Clear</button>
        </div>
    );
}