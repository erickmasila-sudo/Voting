import { useState, useEffect } from 'react'
import PollForm from './components/PollForm'
import PollList from './components/PollList'

function App() {

  // Load options from localStorage, or start with empty array
  const [options, setOptions] = useState(() => {
    const saved = localStorage.getItem('pollOptions')
    return saved ? JSON.parse(saved) : []
  })

  // Track if user has voted
  const [hasVoted, setHasVoted] = useState(() => {
    return localStorage.getItem('hasVoted') === 'true'
  })

  // Whenever options change, save to localStorage
  useEffect(() => {
    localStorage.setItem('pollOptions', JSON.stringify(options))
  }, [options])

  // Add a new poll option
  const addOption = (text) => {
    const newOption = {
      id: Date.now(),
      text: text,
      votes: 0
    }
    setOptions([...options, newOption])
  }

  // Vote for an option
  const handleVote = (id) => {
    setOptions(options.map(option =>
      option.id === id ? { ...option, votes: option.votes + 1 } : option
    ))
    setHasVoted(true)
    localStorage.setItem('hasVoted', 'true')
  }

  // Reset all votes
  const handleReset = () => {
    setOptions(options.map(option => ({ ...option, votes: 0 })))
    setHasVoted(false)
    localStorage.setItem('hasVoted', 'false')
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Voting Poll App</h1>
      <PollForm addOption={addOption} />
      <PollList
        options={options}
        hasVoted={hasVoted}
        handleVote={handleVote}
        handleReset={handleReset}
      />
    </div>
  )
}

export default App