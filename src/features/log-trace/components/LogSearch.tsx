import React, { useMemo, useState } from 'react'
import { Input, Button, Space, Empty, Tooltip } from 'antd'
import { SearchOutlined, ClearOutlined } from '@ant-design/icons'
import useLogStore from '@stores/logStore'
import { debounce } from '@utils/formatters'
import '../styles/log-search.css'

export const LogSearch: React.FC = () => {
  const { setSearchQuery, searchQuery, applyFilters, rawLogs } = useLogStore()
  const [inputValue, setInputValue] = useState(searchQuery)
  const [isRegex, setIsRegex] = useState(false)

  const handleSearch = React.useMemo(
    () =>
      debounce((value: string) => {
        setSearchQuery(value)
        applyFilters()
      }, 300),
    [setSearchQuery, applyFilters]
  )

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    handleSearch(value)
  }

  const handleClear = () => {
    setInputValue('')
    setSearchQuery('')
    applyFilters()
  }

  const handleRegexToggle = () => {
    setIsRegex(!isRegex)
  }

  const resultCount = useMemo(() => {
    if (!searchQuery) return rawLogs.length
    const q = searchQuery.toLowerCase()
    return rawLogs.filter(
      (log) =>
        log.message.toLowerCase().includes(q) ||
        log.userId.toLowerCase().includes(q) ||
        log.source?.toLowerCase().includes(q)
    ).length
  }, [rawLogs, searchQuery])

  return (
    <div className='log-search-container'>
      <div className='log-search-header'>
        <label className='log-search-label'>Search Logs</label>
        <span className='log-search-result-count'>{resultCount} results</span>
      </div>

      <div className='log-search-input-group'>
        <Input
          placeholder='Search by message, user, or source...'
          value={inputValue}
          onChange={handleInputChange}
          prefix={<SearchOutlined />}
          allowClear={false}
          className='log-search-input'
        />
        <Button
          type='text'
          icon={<ClearOutlined />}
          onClick={handleClear}
          className='log-search-clear-btn'
          title='Clear search'
        />
      </div>

      <div className='log-search-options'>
        <Tooltip title='Support regex patterns like /pattern/i'>
          <Button
            size='small'
            type={isRegex ? 'primary' : 'default'}
            onClick={handleRegexToggle}
            className='log-search-regex-btn'
          >
            Regex
          </Button>
        </Tooltip>
      </div>
    </div>
  )
}

export default LogSearch
