import { useEffect, useState } from "react";

function MiComponente() {
  const [contador, setContador] = useState(0);

  // Se ejecuta al montar y cada vez que cambia 'contador'
  useEffect(() => {
    console.log("El contador cambió a:", contador);
  }, [contador]);

  // Se ejecuta solo al montar ([]) y la limpieza al desmontar (return)
  useEffect(() => {
    console.log("El componente se montó");

    return () => {
      console.log("El componente se desmontó");
    };
  }, []);

  function handleIncrementar() {
    setContador((prev) => prev + 1);
  }

  return (
    <div>
      <p>Contador: {contador}</p>
      <button onClick={handleIncrementar}>Incrementar</button>
    </div>
  );
}

export default function Eje11() {
  return <MiComponente />;
}