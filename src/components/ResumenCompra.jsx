function ResumenCompra({ carrito, totalGeneral, cerrarResumen, confirmarCompra }) {
    return (
        <div className="resumen-overlay">
            <div className="resumen-modal">
                <h2>Resumen de Compra</h2>
                <div className="resumen-lista">
                    {carrito.map((item) => (
                        <div key={item.id} className="resumen-item">
                            <span>
                                {item.imagen} {item.nombre} x{item.cantidad}
                            </span>
                            <span>${(item.precio * item.cantidad).toFixed(2)}</span>
                        </div>
                    ))}
                </div>
                <div className="resumen-total">
                    <strong>Total: ${totalGeneral.toFixed(2)}</strong>
                </div>
                <div className="resumen-acciones">
                    <button className="btn-continuar" onClick={cerrarResumen}>
                        Cancelar
                    </button>
                    <button className="btn-completar" onClick={confirmarCompra}>
                        Confirmar Compra
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ResumenCompra;
