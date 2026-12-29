import { useState } from 'react'

function Filter(props) {
  return (
    <div>
      filter names: <input
        value={props.filter}
        onChange={props.onChange}
      />
    </div>
  )
}

function PersonForm(props) {
  return (
    <form onSubmit={props.addPerson}>
      <div>
        name: <input
          value={props.newName}
          onChange={props.handleNameChange}
        />
      </div>
      <div>
        number: <input
          value={props.newNumber}
          onChange={props.handleNumberChange}
        />
      </div>
      <button type="submit">add</button>
    </form>
  )
}

function Persons(props) {
  return (
    <div>
      {props.persons.map(person => (
        <p key={person.name}>
          {person.name}: {person.number}
        </p>
      ))}
    </div>
  )
}

function App() {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-1234567' }
  ])

  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  const addPerson = (event) => {
    event.preventDefault()

    const exists = persons.some(
      person => person.name === newName
    )

    if (exists) {
      alert(`${newName} is already added to phonebook`)
      return
    }

    const newPerson = {
      name: newName,
      number: newNumber
    }

    setPersons([...persons, newPerson])
    setNewName('')
    setNewNumber('')
  }
  const filteredPersons = persons.filter(
    person => person.name.toLowerCase().includes(
      filter.toLowerCase()
    )
  )

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter
        filter={filter}
        onChange={event => setFilter(event.target.value)}
      />
      <h2>Add a new contact</h2>
      <PersonForm
        addPerson={addPerson}
        newName={newName}
        newNumber={newNumber}
        handleNameChange={event => setNewName(event.target.value)}
        handleNumberChange={event => setNewNumber(event.target.value)}
      />
      <h2>Numbers</h2>
      <Persons persons={filteredPersons} />
    </div>
  )
}

export default App