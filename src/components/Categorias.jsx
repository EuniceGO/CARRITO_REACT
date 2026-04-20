function Categorias({ categorias, categoriaActiva, setCategoriaActiva }) {
    return (
        <div className="categorias">
            <h2>Categorías</h2>
            <div className="categorias-lista">
                <button
                    className={`categoria-btn ${categoriaActiva === null ? "activa" : ""}`}
                    onClick={() => setCategoriaActiva(null)}
                >
                    Todas
                </button>
                {categorias.map((cat) => (
                    <button
                        key={cat.id}
                        className={`categoria-btn ${categoriaActiva === cat.id ? "activa" : ""}`}
                        onClick={() => setCategoriaActiva(cat.id)}
                    >
                        {cat.icono} {cat.nombre.replace(cat.icono + " ", "")}
                    </button>
                ))}
            </div>
        </div>
    );
}

export default Categorias;
