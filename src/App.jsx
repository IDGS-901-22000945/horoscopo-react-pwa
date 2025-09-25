import { useState } from "react";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");
  const [fecha, setFecha] = useState("");
  const [signo, setSigno] = useState("");
  const [lectura, setLectura] = useState("");

  const getSigno = (dia, mes) => {
    if ((mes === 3 && dia >= 21) || (mes === 4 && dia <= 19)) return "aries";
    if ((mes === 4 && dia >= 20) || (mes === 5 && dia <= 20)) return "tauro";
    if ((mes === 5 && dia >= 21) || (mes === 6 && dia <= 20)) return "geminis";
    if ((mes === 6 && dia >= 21) || (mes === 7 && dia <= 22)) return "cancer";
    if ((mes === 7 && dia >= 23) || (mes === 8 && dia <= 22)) return "leo";
    if ((mes === 8 && dia >= 23) || (mes === 9 && dia <= 22)) return "virgo";
    if ((mes === 9 && dia >= 23) || (mes === 10 && dia <= 22)) return "libra";
    if ((mes === 10 && dia >= 23) || (mes === 11 && dia <= 21)) return "escorpio";
    if ((mes === 11 && dia >= 22) || (mes === 12 && dia <= 21)) return "sagitario";
    if ((mes === 12 && dia >= 22) || (mes === 1 && dia <= 19)) return "capricornio";
    if ((mes === 1 && dia >= 20) || (mes === 2 && dia <= 18)) return "acuario";
    if ((mes === 2 && dia >= 19) || (mes === 3 && dia <= 20)) return "piscis";
  };

  const getLectura = (nombre, signo) => {
    const amor = [
      "El amor tocará tu puerta con nuevas oportunidades.",
      "Podrían surgir malentendidos, mantén la calma.",
      "Un lazo del pasado podría volver a tu vida.",
      "Tu magnetismo atraerá a alguien especial.",
      "Hoy es buen día para fortalecer tu relación actual."
    ];

    const dinero = [
      "Recibirás una sorpresa económica inesperada.",
      "Cuida tus gastos, podrías necesitar un ahorro.",
      "Una inversión dará buenos frutos.",
      "El trabajo duro será reconocido por tus superiores.",
      "Podrías encontrar nuevas formas de ingreso."
    ];

    const viajes = [
      "Se aproxima un viaje que cambiará tu perspectiva.",
      "Un destino cercano te traerá momentos de paz.",
      "Podría retrasarse un plan de viaje, pero será para bien.",
      "Viajarás acompañado de alguien especial.",
      "Una escapada de fin de semana renovará tu energía."
    ];

    const randomPick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    return `
      ${nombre}, tu horóscopo para hoy como ${signo.toUpperCase()} es:
      
      Amor: ${randomPick(amor)}
      Dinero: ${randomPick(dinero)}
      Viajes: ${randomPick(viajes)}
    `;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const date = new Date(fecha); 
    const dia = date.getUTCDate();
    const mes = date.getUTCMonth() + 1;
    
    const signoEncontrado = getSigno(dia, mes);
    setSigno(signoEncontrado);

    const textoLectura = getLectura(nombre, signoEncontrado);
    setLectura(textoLectura);
  };

  return (
    <div className="app-container">
      <div className="main-content"> 
        {/* Columna izquierda (Formulario) */}
        <div className="left-panel">
          <h1 className="title">Horóscopo React</h1>
          <form onSubmit={handleSubmit} className="formulario">
            <label>
              Nombre:
              <input
                type="text"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </label>
            <label>
              Fecha de nacimiento:
              <input
                type="date"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                required
              />
            </label>
            <button type="submit">Ver signo</button>
          </form>
        </div>

        {/* Columna derecha (Resultado) */}
        <div className="right-panel">
          {signo ? (
            <div className="resultado">
              <h2>Tu signo es: <span className="capitalize">{signo}</span></h2>
              <img 
                src={`/zodiaco/${signo}.png`} 
                alt={signo} 
                className="imagen-signo" 
              />
              <pre className="lectura">{lectura}</pre>
            </div>
          ) : (
            <p className="placeholder">Aquí aparecerá tu signo...</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;