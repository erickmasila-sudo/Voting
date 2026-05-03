import PollOption from './PollOption'

function PollList({ options, hasVoted, handleVote, handleReset }) {

  // Count total votes using a simple for loop
  let totalVotes = 0
  for (let i = 0; i < options.length; i++) {
    totalVotes = totalVotes + options[i].votes
  }

  return (
    <div className="max-w-md mx-auto bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Poll Options</h2>
        <button
          onClick={handleReset}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
        >
          Reset
        </button>
      </div>

      {options.length === 0 ? (
        <p className="text-gray-400 text-center py-4">No options yet. Add one above!</p>
      ) : (
        options.map(option => (
          <PollOption
            key={option.id}
            option={option}
            totalVotes={totalVotes}
            hasVoted={hasVoted}
            handleVote={handleVote}
          />
        ))
      )}

      <p className="text-right text-sm text-gray-400 mt-3">Total votes: {totalVotes}</p>
    </div>
  )
}

export default PollList