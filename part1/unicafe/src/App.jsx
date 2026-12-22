import { useState } from 'react'

function Button(props) {
  return (
    <button onClick={props.handleClick}>
      {props.text}
    </button>
  )
}

function StatisticLine(props) {
  return (
    <tr>
      <td>{props.text}</td>
      <td>{props.value}</td>
    </tr>
  )
}

function Statistics(props) {
  const all = props.good + props.neutral + props.bad

  if (all === 0) {
    return (
      <div>
        <h2>Statistics</h2>
        <p>No feedback given</p>
      </div>
    )
  }

  const average = (props.good - props.bad) / all
  const positive = (props.good / all) * 100

  return (
  <div>
    <h2>Statistics</h2>

    <table>
      <tbody>
        <StatisticLine text="Good" value={props.good} />
        <StatisticLine text="Neutral" value={props.neutral} />
        <StatisticLine text="Bad" value={props.bad} />
        <StatisticLine text="All" value={all} />
        <StatisticLine text="Average" value={average.toFixed(1)} />
        <StatisticLine text="Positive" value={`${positive.toFixed(1)}%`} />
      </tbody>
    </table>
  </div>
)
}

function App() {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  return (
    <div>
      <h1>Give feedback</h1>

      <Button
        handleClick={() => setGood(good + 1)}
        text="Good"
      />

      <Button
        handleClick={() => setNeutral(neutral + 1)}
        text="Neutral"
      />

      <Button
        handleClick={() => setBad(bad + 1)}
        text="Bad"
      />

      <Statistics
        good={good}
        neutral={neutral}
        bad={bad}
      />
    </div>
  )
}

export default App