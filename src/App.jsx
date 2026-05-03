import { useState } from 'react'
import PollForm from './components/PollForm'
import PollList from './components/PollList'

function App() {

  const [options, setOptions] = useState(() => {
    const saved = localStorage.getItem('pollOptions')
    return saved ? JSON.parse(saved) : []
  })

  const [hasVoted, setHasVoted] = useState(() => {
    return localStorage.getItem('hasVoted') === 'true'
  })

  const addOption = (text) => {
    const newOption = {
      id: Date.now(),
      text: text,
      votes: 0
    }
    const newList = [...options, newOption]
    setOptions(newList)
    localStorage.setItem('pollOptions', JSON.stringify(newList))
  }

  const handleVote = (id) => {
    const newList = []
    for (let i = 0; i < options.length; i++) {
      if (options[i].id === id) {
        newList.push({ ...options[i], votes: options[i].votes + 1 })
      } else {
        newList.push(options[i])
      }
    }
    setOptions(newList)
    setHasVoted(true)
    localStorage.setItem('pollOptions', JSON.stringify(newList))
    localStorage.setItem('hasVoted', 'true')
  }

  const handleReset = () => {
    const newList = []
    for (let i = 0; i < options.length; i++) {
      newList.push({ ...options[i], votes: 0 })
    }
    setOptions(newList)
    setHasVoted(false)
    localStorage.setItem('pollOptions', JSON.stringify(newList))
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