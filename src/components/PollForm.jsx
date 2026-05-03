import { useState } from 'react'

function PollForm({ addOption }) {
const [inputText, setInputText] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputText.trim() === '') return
    addOption(inputText.trim())
    setInputText('')
  }

  return (
    <div className="max-w-md mx-auto mb-6 bg-white p-4 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-3">Add a Poll Option</h2>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type an option..."
          className="flex-1 border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add
        </button>
      </form>
    </div>
  )
}

export default PollForm