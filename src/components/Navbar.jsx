import { Link, useNavigate } from "react-router-dom"

import "../styles/navbar.css"

function Navbar() {

    const navigate = useNavigate()

    const logout = () => {

        localStorage.removeItem("user")

        navigate("/")
    }

    return (

        <nav className="navbar">

            <div className="navbar-logo">
                RealMind
            </div>

            <div className="navbar-links">

                <Link to="/home">
                    Acertijos
                </Link>

                <Link to="/ranking">
                    Ranking
                </Link>

                <Link to="/profile">
                    Perfil
                </Link>

                <Link to="/market">
                    Mercado
                </Link>

                <Link to="/publications">
                    Publicaciones
                </Link>

            </div>

            <button
                className="logout-btn-navbar"
                onClick={logout}
            >
                Cerrar sesión
            </button>

        </nav>
    )
}

export default Navbar