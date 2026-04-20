function ProductoCard({ producto, agregarAlCarrito }) {
    return (
        <div className="producto-card">
            <div className="producto-imagen">{producto.imagen}</div>
            <h3 className="producto-nombre">{producto.nombre}</h3>
            <p className="producto-descripcion">{producto.descripcion}</p>
            <p className="producto-precio">${producto.precio.toFixed(2)}</p>
            <button
                className="btn-agregar"
                onClick={() => agregarAlCarrito(producto)}
            >
                + Agregar al carrito
            </button>
        </div>
    );
}

export default ProductoCard;
