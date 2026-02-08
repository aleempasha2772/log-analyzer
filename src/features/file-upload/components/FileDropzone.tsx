import React, { useState, useCallback } from 'react'
import { InboxOutlined } from '@ant-design/icons'
import { message, Progress } from 'antd'
import { useLogParser } from '../hooks/useLogParser'
import { validateLogFile } from '@utils/validators'
import useUIStore from '@stores/uiStore'
import useLogStore from '@stores/logStore'
import '../styles/file-dropzone.css'

export const FileDropzone: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false)
  const { parseFile } = useLogParser()
  const { setFileUploadModalVisible } = useUIStore()
  const { isProcessing, uploadProgress } = useLogStore()

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback(
    async (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault()
      e.stopPropagation()
      setIsDragging(false)

      const files = Array.from(e.dataTransfer.files)
      if (files.length === 0) return

      const file = files[0]
      const validation = validateLogFile(file)

      if (!validation.valid) {
        message.error(validation.error)
        return
      }

      try {
        message.loading({ content: `Processing ${file.name}...`, key: 'parsing' })
        await parseFile(file)
        message.success({ content: `Successfully parsed ${file.name}`, key: 'parsing' })
        setFileUploadModalVisible(false)
      } catch (error) {
        message.error({
          content: error instanceof Error ? error.message : 'Failed to parse file',
          key: 'parsing',
        })
      }
    },
    [parseFile, setFileUploadModalVisible]
  )

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.currentTarget.files || [])
      if (files.length === 0) return

      const file = files[0]
      const validation = validateLogFile(file)

      if (!validation.valid) {
        message.error(validation.error)
        return
      }

      try {
        message.loading({ content: `Processing ${file.name}...`, key: 'parsing' })
        await parseFile(file)
        message.success({ content: `Successfully parsed ${file.name}`, key: 'parsing' })
        setFileUploadModalVisible(false)
      } catch (error) {
        message.error({
          content: error instanceof Error ? error.message : 'Failed to parse file',
          key: 'parsing',
        })
      }
    },
    [parseFile, setFileUploadModalVisible]
  )

  return (
    <div
      className={`file-dropzone ${isDragging ? 'dragging' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className='dropzone-content'>
        <InboxOutlined className='dropzone-icon' />
        <p className='dropzone-text'>Drag and drop your log file here</p>
        <p className='dropzone-hint'>or</p>
        <label htmlFor='file-input' className='dropzone-button'>
          Browse Files
        </label>
        <input
          id='file-input'
          type='file'
          accept='.log,.txt,.text'
          onChange={handleFileSelect}
          style={{ display: 'none' }}
          disabled={isProcessing}
        />
      </div>

      {isProcessing && (
        <div className='processing-progress'>
          <Progress percent={uploadProgress} status='active' showInfo={false} />
          <p>Processing file...</p>
        </div>
      )}

      <div className='dropzone-info'>
        <p>Accepted formats: .log, .txt, .text</p>
        <p>Max file size: 50MB</p>
      </div>
    </div>
  )
}

export default FileDropzone
