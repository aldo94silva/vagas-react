import { Link } from "react-router";
import '../style/Vagas.css'

function VagasCard({
    id,
    empresa,
    cargo,
    salario,
    modelo,
    area,
    estado,
    publicada,
}) {

    const iniciais = empresa ? empresa.trim().slice(0, 2).toUpperCase() : "";

    return (
        <div className="card">
            <div className="card__avatar">
                {iniciais}
            </div>

            <div className="card__text">
                <p>{empresa}</p>
                <h3 className="card__title">{cargo}</h3>
                <span className="card__badge">{salario}</span>
                <span className="card__badge">{modelo}</span>
                <span className="card__badge">{estado}</span>
                <span className="card__badge">{area}</span>
            </div>
            <div className="card__actions">
                <span className="card__badge">{publicada}</span>
                <Link to={`/vaga/${id}`}>Candidatar-se</Link>
            </div>
        </div>
    )


}
export default VagasCard;