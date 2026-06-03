import {
    useEffect,
    useState
} from "react"

import "../styles/profile.css"
import Navbar from "../components/Navbar"

function Profile() {

    const [profile, setProfile] =
        useState(null)

    const user =
        JSON.parse(
            localStorage.getItem("user")
        )

    const [achievements, setAchievements] =
    useState([])

    useEffect(() => {

        fetch(
        `http://localhost:3000/api/profile/${user.idUsuario}`
    )

    .then((response) =>
        response.json()
    )

    .then((data) => {

        setProfile(data)
    })

    // Logros

    fetch(
        `http://localhost:3000/api/achievements/${user.idUsuario}`
    )

    .then((response) =>
        response.json()
    )

    .then((data) => {

        setAchievements(data)
    })

}, [])

    if (!profile) {

        return <h1>Cargando...</h1>
    }

    return (
        <>
    <Navbar />

    <div className="profile-container">

            <div className="profile-card">

                <h1 className="profile-title">
                    Perfil
                </h1>

                <div className="profile-info">

                    <p>
                        <strong>Usuario:</strong>
                        {" "}
                        {profile.nombre}
                    </p>

                    <p>
                        <strong>Email:</strong>
                        {" "}
                        {profile.email}
                    </p>

                    <p>
                        <strong>Plan:</strong>
                        {" "}
                        {profile.plan}
                    </p>

                    <p>
                        <strong>Partidas jugadas:</strong>
                        {" "}
                        {profile.partidasJugadas}
                    </p>

                    <p>
                        <strong>Puntaje total:</strong>
                        {" "}
                        {profile.puntajeTotal}
                    </p>

                    <p>
                        <strong>Mejor puntaje:</strong>
                        {" "}
                        {profile.mejorPuntaje}
                    </p>

                    <h2 className="section-title">
    Logros
</h2>

<div className="achievements-container">

    {achievements.map((achievement) => (

        <div

            key={achievement.idLogro}

            className={
                achievement.obtenido
                ? "achievement unlocked"
                : "achievement locked"
            }
        >

            <h3>
                {achievement.obtenido
                    ? "🏆"
                    : "🔒"}
                {" "}
                {achievement.nombreLogro}
            </h3>

            <p>
                {achievement.descripcion}
            </p>

        </div>
    ))}

</div>

                </div>

            </div>

        </div>

</>

        
    )
}

export default Profile