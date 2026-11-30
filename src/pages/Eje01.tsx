import { Component } from "react";
interface Props {
    nombre:string
}

class Saluda extends Component <Props>{
  render() {
    return <div>Hola</div>;
  }
}

export default function Eje01() {
  return (
    <div>
      <Saluda nombre="Manolo"/>
    </div>
  );
}