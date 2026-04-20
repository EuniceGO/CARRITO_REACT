import CarritoItem from "./CarritoItem";

function Carrito({
    carrito,
    incrementarCantidad,
    decrementarCantidad,
    eliminarDelCarrito,
    totalGeneral,
    continuarComprando,
    completarCompra,
}) {
    if (carrito.length === 0) {
        return (
            <div className="carrito-vacio">
                <h2>Carrito de Compras</h2>
                <p>Tu carrito está vacío</p>
                <button className="btn-continuar" onClick={continuarComprando}>
                    Ir a comprar
                </button>
            </div>
        );
    }

    return (
        <div className="carrito">
            <h2>🛒 Carrito de Compras</h2>
            <div className="carrito-tabla-container">
                <table className="carrito-tabla">
                    <thead>
                        <tr>
                            <th>Producto</th>
                            <th>Precio</th>
                            <th>Cantidad</th>
                            <th>Subtotal</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {carrito.map((item) => (
                            <CarritoItem
                                key={item.id}
                                item={item}
                                incrementarCantidad={incrementarCantidad}
                                decrementarCantidad={decrementarCantidad}
                                eliminarDelCarrito={eliminarDelCarrito}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="carrito-total">
                <h3>Total: ${totalGeneral.toFixed(2)}</h3>
            </div>
            <div className="carrito-acciones">
                <button className="btn-continuar" onClick={continuarComprando}>
                    Continuar comprando
                </button>
                <button className="btn-completar" onClick={completarCompra}>
                    Completar compra
                </button>
            </div>
        </div>
    );
}

export default Carrito;
