import { useParams } from "react-router";
import vagasList from "../data/vagas.js";

function VagaDetalhe() {
    const { id } = useParams();
    const vagasLoop = vagasList.filter(item => {
        return item.id === Number(id)
    });

    if (vagasLoop.length === 0) {
        return (
            <div>
                <h1>Vaga com ID {id} não encontrada</h1>
            </div>
        )
    }

    const vagaSelecionada = vagasLoop[0];

    return (
        <div>
            <h1>Detalhes da Vaga {id}</h1>
            <p>Informações sobre a vaga selecionada</p>
            <h3>{vagaSelecionada.cargo}</h3>
            <h4>{vagaSelecionada.empresa}</h4>
            <p>{vagaSelecionada.area}</p>
            <p>{vagaSelecionada.modelo}</p>
            <p>R${vagaSelecionada.salario}</p>
        </div>
    )
}
export default VagaDetalhe;