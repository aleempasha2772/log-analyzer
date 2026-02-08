import React from 'react'
import { Card } from 'antd'
import ChatMessages from './ChatMessages'
import ChatInput from './ChatInput'
import '../styles/chat-interface.css'

export const ChatInterface: React.FC = () => {
  return (
    <Card className='chat-interface-card'>
      <div className='chat-interface'>
        <div className='chat-header'>
          <h2>🤖 Log Assistant</h2>
          <p>Ask me anything about your logs</p>
        </div>
        <div className='chat-main'>
          <ChatMessages />
        </div>
        <div className='chat-footer'>
          <ChatInput />
        </div>
      </div>
    </Card>
  )
}

export default ChatInterface
