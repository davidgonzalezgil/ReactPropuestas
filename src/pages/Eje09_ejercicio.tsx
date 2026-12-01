interface Props {
  celsius?: number;
}

function ConversorTemperatura({celsius=30}: Props) {

  if (celsius < -273) {
    return (
      <p style={{color:"red"}}>
        cagaste: {celsius} temperatura incorrecta.
      </p>
    );
  }

  const fahrenheit = (celsius * 9) / 5 + 32;
  return (
    <p>
      {celsius} son: <strong> {fahrenheit.toFixed(1)}°F</strong>
    </p>
  );
}

export default function Eje09_ejercicio() {
  return (
    <div>
      <h2>conversor de temperatura</h2>

      <ConversorTemperatura />
      <ConversorTemperatura celsius={0} />
      <ConversorTemperatura celsius={-40} />
      <ConversorTemperatura celsius={-300} />
    </div>
  );
}