import { useState } from 'react'

function App() {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 90 percent of the development time.',
    'Any fool can write code that a computer can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place.'
  ]

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0))

  function nextAnecdote() {
  const random = Math.floor(Math.random() * anecdotes.length)
  setSelected(random)
}
function vote() {
  const copy = [...votes]
  copy[selected] += 1
  setVotes(copy)
}
const maxVotes = Math.max(...votes)
const mostVoted = votes.indexOf(maxVotes)

return (
  <div>
    <h1>Anecdote of the day</h1>
    <p>{anecdotes[selected]}</p>

    <p>Has {votes[selected]} votes</p>

    <button onClick={vote}>
      Vote
    </button>

    <button onClick={nextAnecdote}>
      Next anecdote
    </button>

    <h1>Anecdote with most votes</h1>

    <p>{anecdotes[mostVoted]}</p>
    <p>Has {maxVotes} votes</p>
  </div>
)

}

export default App