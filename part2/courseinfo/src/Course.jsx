function Header(props) {
  return <h1>{props.course}</h1>
}

function Part(props) {
  return <p>{props.part} {props.exercises}</p>
}

function Content(props) {
  return (
    <div>
      {props.parts.map(part => (
        <Part
          key={part.id}
          part={part.name}
          exercises={part.exercises}
        />
      ))}
    </div>
  )
}

function Total(props) {
  const total = props.parts.reduce(
    (sum, part) => sum + part.exercises, 0
  )

  return <p><strong>Total of {total} exercises</strong></p>
}
 function Course(props) {
  return (
    <div>
      <Header course={props.course.name} />
      <Content parts={props.course.parts} />
      <Total parts={props.course.parts} />
    </div>
  )
}

export default Course