import { useParams, Outlet } from "react-router";
import vagasList from "../data/vagas.js";
import "../style/Detalhe.css";
import Footer from "../components/Footer";
import Header from "../components/Header";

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

    return (
        <div className="pagina_detalhe_wrapper">
            <Header />

            <main className="vaga_container">
                <h1>Detalhes da Vaga {id}</h1>
                <p className="paragrafo1">Informações sobre a vaga selecionada</p>
                <h3>{vagaSelecionada.cargo}</h3>
                <h4>{vagaSelecionada.empresa}</h4>
                <div className="paragrafo2">
                    <p>Área: {vagaSelecionada.area}</p>
                    <p>Modelo: {vagaSelecionada.modelo}</p>
                    <p>Estado:  {vagaSelecionada.estado}</p>
                    <p className="azul">Salário: R${vagaSelecionada.salario}</p>
                </div>

                {/* Renderiza rotas filhas caso existam */}
                <Outlet />
            </main>

            <Footer />
        </div>
    );
}

export default VagaDetalhe;