import { useEffect, useState } from "react";
import "./Contador.css";

const Contador = () => {
  const [contador, setContador] = useState(
    Number(localStorage.getItem("contador")) || 0
  ); //useState sirve como una caja que guarda una variable y al cambiar el valor de una variable se hace de forma indirecta

  useEffect(() => {
    //Nos sirve para manejar efectos secundarios ejemplo peticiones a una API, cuando una variable cambie que ocurra un efecto como modificar el LocalStorage
    localStorage.setItem("contador", contador);
    //GET - Petición de pedir productos
    /* ... */
  }, [contador]);

  const handleSum = () => {
    setContador(contador + 1);
  };

  const handleRes = () => {
    setContador(contador - 1);
  };

  const handleReset = () => {
    localStorage.removeItem("contador");
    setContador(0);
  };

  return (
    <div className="contador-container">
      <h2 className="contador-titulo">Contador</h2>
      <div className="contador-display">{contador}</div>
      <div className="contador-botones">
        <button className="contador-boton" onClick={() => handleRes()}>
          -
        </button>
        <button className="contador-boton" onClick={() => handleSum()}>
          +
        </button>
        <button onClick={handleReset}>Resetear</button>
      </div>
    </div>
  );
};

export default Contador;
