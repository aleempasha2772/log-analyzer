import React, { useEffect, useRef } from 'react'
import { Spin, Empty } from 'antd'
import { RobotOutlined, UserOutlined } from '@ant-design/icons'
import useChatStore from '@stores/chatStore'
import '../styles/chat-messages.css'

export const ChatMessages: React.FC = () => {
  const { messages, isLoading } = useChatStore()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  if (messages.length === 0 && !isLoading) {
    return (
      <div className='chat-empty'>
        <Empty
          description='Start a conversation'
          style={{
            marginTop: '60px',
          }}
        />
        <div className='chat-suggestions'>
          <p className='suggestions-title'>Try asking:</p>
          <ul className='suggestions-list'>
            <li>📊 Show me logs for user=abc123</li>
            <li>🔍 What are the most common errors?</li>
            <li>📈 What is the error rate?</li>
            <li>⏰ Show me logs from the last hour</li>
          </ul>
        </div>
      </div>
    )
  }

  return (
    <div className='chat-messages-container'>
      {messages.map((message) => (
        <div key={message.id} className={`message message-${message.role}`}>
          <div className='message-icon'>
            {message.role === 'user' ? <UserOutlined /> : <RobotOutlined />}
          </div>
          <div className='message-content'>
            <p className={`message-text message-${message.role}`}>{message.content}</p>
            {message.isLoading && <Spin size='small' style={{ marginTop: '8px' }} />}
            <span className='message-time'>{message.timestamp.toLocaleTimeString()}</span>
          </div>
        </div>
      ))}
      {isLoading && (
        <div className='message message-assistant'>
          <div className='message-icon'>
            <RobotOutlined />
          </div>
          <div className='message-content'>
            <Spin size='small' />
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default ChatMessages
