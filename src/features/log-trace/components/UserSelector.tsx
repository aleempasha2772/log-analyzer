import React, { useMemo, useCallback, useState } from 'react'
import { Select, Empty, Button } from 'antd'
import useLogStore from '@stores/logStore'
import LogService from '@services/logService'
import { debounce } from '@utils/formatters'
import '../styles/user-selector.css'

export const UserSelector: React.FC = () => {
  const { rawLogs, selectedUserId, setSelectedUserId, applyFilters } = useLogStore()
  const [searchValue, setSearchValue] = useState('')

  const uniqueUsers = useMemo(() => {
    // Use LogService to get filtered user IDs (excludes unknown/invalid users)
    const users = LogService.getUniqueUsers(rawLogs)
    console.log(`📊 UserSelector - Raw logs: ${rawLogs.length}, Unique valid users: ${users.length}`, users)
    return users.filter((user) => !searchValue || user.toLowerCase().includes(searchValue.toLowerCase()))
  }, [rawLogs, searchValue])

  const handleSearch = useCallback(
    debounce((value: string) => {
      setSearchValue(value)
    }, 300),
    []
  )

  const handleChange = useCallback(
    (value: string | null) => {
      setSelectedUserId(value)
      applyFilters()
    },
    [setSelectedUserId, applyFilters]
  )

  const handleClear = useCallback(() => {
    setSelectedUserId(null)
    setSearchValue('')
    applyFilters()
  }, [setSelectedUserId, applyFilters])

  return (
    <div className='user-selector-container'>
      <label className='user-selector-label'>Filter by User ID</label>
      <div className='user-selector-input'>
        <Select
          placeholder='Select User ID or search...'
          allowClear
          showSearch
          onSearch={handleSearch}
          onChange={handleChange}
          value={selectedUserId}
          style={{ width: '100%' }}
          options={uniqueUsers.map((user) => ({
            label: user,
            value: user,
          }))}
          notFoundContent={<Empty description='No users found' style={{ margin: '8px 0' }} />}
          filterOption={false}
        />
      </div>
      {selectedUserId && (
        <Button type='text' danger size='small' onClick={handleClear} className='user-selector-clear'>
          Clear Filter
        </Button>
      )}
    </div>
  )
}

export default UserSelector
