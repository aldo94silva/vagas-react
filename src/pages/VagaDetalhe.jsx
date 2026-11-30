import { useParams, Outlet } from "react-router";
import vagasList from "../data/vagas.js";
import "../style/Detalhe.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { useState } from "react";

function VagaDetalhe() {
    const { id } = useParams();
    const vagasLoop = vagasList.filter((item) => item.id === Number(id));

    if (vagasLoop.length === 0) {
        return (
            <div className="pagina_detalhe_wrapper">
                <Header />
                <main className="vaga_container">
                    <h1>Vaga com ID {id} não encontrada</h1>
                </main>
                <Footer />
            </div>
        );
    }

    const vagaSelecionada = vagasLoop[0];
    const [candidatou, setCandidatou] = useState(false);

    function handleCandidatar() {
        setCandidatou(true);
    }

    return (
        <div className="pagina_detalhe_wrapper">
            <Header />

            <main className="vaga_container">
                <h1>Detalhes da Vaga</h1>
                <p className="paragrafo1">Informações sobre a vaga selecionada</p>
                <h3>{vagaSelecionada.cargo}</h3>
                <h4>{vagaSelecionada.empresa}</h4>
                <div className="paragrafo2">
                    <p>Área: {vagaSelecionada.area}</p>
                    <p>Modelo: {vagaSelecionada.modelo}</p>
                    <p>Estado:  {vagaSelecionada.estado}</p>
                    <p className="azul">Salário: R${vagaSelecionada.salario}</p>
                </div>
                <h3 className="descricao">
                    Descrição da Vaga
                    <p> {vagaSelecionada.descricao}</p>
                </h3>
                <h3 className="descricao">
                    Requisitos
                    <p> {vagaSelecionada.requisitos}</p>
                </h3>
                <h3 className="descricao1">
                    Beneficios
                    <p> {vagaSelecionada.beneficios}</p>
                    <div className="teste">
                        <button
                            type="button"
                            className={`btn-candidatar ${candidatou ? "candidatado" : ""}`}
                            onClick={handleCandidatar}
                        >
                            {candidatou ? "Candidatura Enviada" : "Candidatar-se"}
                        </button>

                        {candidatou && (
                            <div className="confirmacao-box" role="status" aria-live="polite">
                                <strong>Candidatura confirmada!</strong>
                                <p>
                                    Você se candidatou para{" "}
                                    <strong>{vagaSelecionada.cargo}</strong> na{" "}
                                    <strong>{vagaSelecionada.empresa}</strong>. Boa sorte no processo!
                                </p>
                            </div>
                        )}
                    </div>
                </h3>

                { }



                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default VagaDetalhe;