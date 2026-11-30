function Saluda() {
  return <div>Hola</div>
}

const Saluda2 = () => {
  return <div>Hola2</div>
}

export default function Eje02() {
  return (
    <div>
      <Saluda />
      <Saluda2 />
    </div>
  )
}