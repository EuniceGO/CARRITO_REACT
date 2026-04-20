import { useState } from "react";
import { categorias, productos } from "./data/productosData";
import useCarrito from "./hooks/useCarrito";
import Categorias from "./components/Categorias";
import Productos from "./components/Productos";
import Carrito from "./components/Carrito";
import ResumenCompra from "./components/ResumenCompra";
import "./App.css";

function App() {
    const [categoriaActiva, setCategoriaActiva] = useState(null);
    const [vistaCarrito, setVistaCarrito] = useState(false);
    const [mostrarResumen, setMostrarResumen] = useState(false);

    const {
        carrito,
        agregarAlCarrito,
        incrementarCantidad,
        decrementarCantidad,
        eliminarDelCarrito,
        vaciarCarrito,
        totalGeneral,
        cantidadTotal,
    } = useCarrito();

    const continuarComprando = () => {
        setVistaCarrito(false);
    };

    const completarCompra = () => {
        setMostrarResumen(true);
    };

    const confirmarCompra = () => {
        alert(
            "Compra realizada con exito!\n\n" +
            "Productos: " + cantidadTotal + "\n" +
            "Total: $" + totalGeneral.toFixed(2) + "\n\n" +
            "Gracias por tu compra!"
        );
        vaciarCarrito();
        setMostrarResumen(false);
        setVistaCarrito(false);
    };

    return (
        <div className="app">
            <header className="header">
                <h1 onClick={() => setVistaCarrito(false)}>Mi Tienda</h1>
                <button
                    className="btn-carrito-header"
                    onClick={() => setVistaCarrito(true)}
                >
                    Carrito ({cantidadTotal})
                </button>
            </header>

            <main className="main">
                {vistaCarrito ? (
                    <Carrito
                        carrito={carrito}
                        incrementarCantidad={incrementarCantidad}
                        decrementarCantidad={decrementarCantidad}
                        eliminarDelCarrito={eliminarDelCarrito}
                        totalGeneral={totalGeneral}
                        continuarComprando={continuarComprando}
                        completarCompra={completarCompra}
                    />
                ) : (
                    <>
                        <Categorias
                            categorias={categorias}
                            categoriaActiva={categoriaActiva}
                            setCategoriaActiva={setCategoriaActiva}
                        />
                        <Productos
                            productos={productos}
                            categoriaActiva={categoriaActiva}
                            agregarAlCarrito={agregarAlCarrito}
                        />
                    </>
                )}
            </main>

            {mostrarResumen && (
                <ResumenCompra
                    carrito={carrito}
                    totalGeneral={totalGeneral}
                    cerrarResumen={() => setMostrarResumen(false)}
                    confirmarCompra={confirmarCompra}
                />
            )}
        </div>
    );
}

export default App;
