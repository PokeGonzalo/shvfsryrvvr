import { useState } from "react"
import { useNavigate } from "react-router-dom"

import "../styles/market.css"
import Navbar from "../components/Navbar"

function Market() {

    const navigate = useNavigate()

    const user =
        JSON.parse(
            localStorage.getItem("user")
        )

    const [selectedPlan, setSelectedPlan] =
        useState(user.idPlan)

    const plans = [

        {
            id: 1,
            nombre: "GRATIS",
            descripcion:
                "Acceso básico"
        },

        {
            id: 2,
            nombre: "BÁSICO",
            descripcion:
                "Más categorías y beneficios"
        },

        {
            id: 3,
            nombre: "PREMIUM",
            descripcion:
                "Acceso completo"
        }
    ]

    const changePlan = async () => {

        const response = await fetch(
            "http://localhost:3000/api/plans/update",
            {
                method: "PUT",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    idUsuario:
                        user.idUsuario,

                    idPlan:
                        selectedPlan
                })
            }
        )

        if (response.ok) {

            user.idPlan =
                selectedPlan

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            )

            alert(
                "Plan actualizado correctamente"
            )

            navigate("/home")
        }
    }

    return (
        <>
    <Navbar />

    <div className="market-container">

            <div className="market-card">

                <h1>
                    Mercado de Planes
                </h1>

                {

                    plans.map((plan) => (

                        <div
                            key={plan.id}

                            className={`plan-card ${
                                selectedPlan ===
                                plan.id
                                    ? "selected"
                                    : ""
                            }`}
                        >

                            <h2>
                                {plan.nombre}
                            </h2>

                            <p>
                                {plan.descripcion}
                            </p>

                            {

                                user.idPlan ===
                                plan.id && (

                                    <span>
                                        Plan Actual
                                    </span>
                                )
                            }

                            <input

                                type="radio"

                                checked={
                                    selectedPlan ===
                                    plan.id
                                }

                                onChange={() =>
                                    setSelectedPlan(
                                        plan.id
                                    )
                                }
                            />

                        </div>
                    ))
                }

                <button
                    className="accept-btn"
                    onClick={changePlan}
                >

                    Aceptar

                </button>

            </div>

        </div>
</>

        
    )
}

export default Market