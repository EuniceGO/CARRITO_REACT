function CarritoItem({ item, incrementarCantidad, decrementarCantidad, eliminarDelCarrito }) {
    const subtotal = item.precio * item.cantidad;

    return (
        <tr className="carrito-item">
            <td className="item-info">
                <span className="item-imagen">{item.imagen}</span>
                <span className="item-nombre">{item.nombre}</span>
            </td>
            <td className="item-precio">${item.precio.toFixed(2)}</td>
            <td className="item-cantidad">
                <button
                    className="btn-cantidad"
                    onClick={() => decrementarCantidad(item.id)}
                >
                    -
                </button>
                <span className="cantidad-valor">{item.cantidad}</span>
                <button
                    className="btn-cantidad"
                    onClick={() => incrementarCantidad(item.id)}
                >
                    +
                </button>
            </td>
            <td className="item-subtotal">${subtotal.toFixed(2)}</td>
            <td>
                <button
                    className="btn-eliminar"
                    onClick={() => eliminarDelCarrito(item.id)}
                >
                    🗑️
                </button>
            </td>
        </tr>
    );
}

export default CarritoItem;
