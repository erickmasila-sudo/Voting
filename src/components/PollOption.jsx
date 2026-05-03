function PollOption({ option, totalVotes, hasVoted, handleVote }) {

  // Calculate percentage using a simple if/else
  let percentage = 0
  if (totalVotes > 0) {
    percentage = Math.round((option.votes / totalVotes) * 100)
  }

  return (
    <div className="mb-4 p-3 border border-gray-200 rounded-lg">

      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-gray-700">{option.text}</span>
        <span className="text-sm text-gray-500">{option.votes} votes</span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
        <div
          className="bg-blue-500 h-3 rounded-full transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex justify-between items-center">
        <span className="text-sm text-gray-500">{percentage}%</span>
        <button
          onClick={() => handleVote(option.id)}
          disabled={hasVoted}
          className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Vote
        </button>
      </div>

    </div>
  )
}

export default PollOption