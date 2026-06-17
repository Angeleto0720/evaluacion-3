function TarjetaPasaje({ cantidad }) {
  const destino = "Pucón";
  const precio = 12000;

  const total = precio * cantidad;

  return (
    <div className="tarjeta">

      <img
        src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800"
        alt="Pucón"
      />

      <h2>Destino: {destino}</h2>

      <p>
        Precio por pasaje:
        ${precio.toLocaleString("es-CL")}
      </p>

      <p>
        Pasajes: {cantidad}
      </p>

      <h2>
        Total a pagar:
        ${total.toLocaleString("es-CL")}
      </h2>

    </div>
  );
}

export default TarjetaPasaje;