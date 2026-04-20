import ProductoCard from "./ProductoCard";

function Productos({ productos, categoriaActiva, agregarAlCarrito }) {
    const productosFiltrados = categoriaActiva
        ? productos.filter((p) => p.categoriaId === categoriaActiva)
        : productos;

    return (
        <div className="productos">
            <h2>Productos ({productosFiltrados.length})</h2>
            <div className="productos-grid">
                {productosFiltrados.map((producto) => (
                    <ProductoCard
                        key={producto.id}
                        producto={producto}
                        agregarAlCarrito={agregarAlCarrito}
                    />
                ))}
            </div>
            {productosFiltrados.length === 0 && (
                <p className="sin-productos">No hay productos en esta categoría.</p>
            )}
        </div>
    );
}

export default Productos;
