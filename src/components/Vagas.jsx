import { useState, useEffect } from "react";
import vagasList from "../data/vagas.js";
import VagasCard from "./VagasCard.jsx";
import "../style/Vagas.css";

const TIPOS_VAGA = ["Efetivo", "Estágio", "PJ", "CLT/PJ", "Meio período", "Remoto"];
const AREAS_VAGA = ["Engenharia", "Design", "Gestão"];
const LOCALIZACOES_VAGA = [
    "São Paulo",
    "Santa Catarina",
    "Rio Grande do Sul"
];

function Vagas() {

    const [vagas, setVagas] = useState([]);

    const [tiposSelecionados, setTiposSelecionados] = useState([]);
    const [areasSelecionadas, setAreasSelecionadas] = useState([]);
    const [localizacoesSelecionadas, setLocalizacoesSelecionadas] = useState([]);

    // Carrega as vagas fixas e as publicadas
    useEffect(() => {

        const vagasSalvas = JSON.parse(
            localStorage.getItem("vagasList") || "[]"
        );

        setVagas([...vagasList, ...vagasSalvas]);

    }, []);

    const toggleItem = (valor, listaAtual, setLista) => {

        if (listaAtual.includes(valor)) {
            setLista(listaAtual.filter((item) => item !== valor));
        } else {
            setLista([...listaAtual, valor]);
        }

    };

    const limparFiltros = (e) => {

        e.preventDefault();

        setTiposSelecionados([]);
        setAreasSelecionadas([]);
        setLocalizacoesSelecionadas([]);

    };

    const vagasFiltradas = vagas.filter((vaga) => {

        const tipoDaVaga = vaga.tipo ?? vaga.modelo;

        const bateTipo =
            tiposSelecionados.length === 0 ||
            tiposSelecionados.includes(tipoDaVaga);

        const bateArea =
            areasSelecionadas.length === 0 ||
            areasSelecionadas.includes(vaga.area);

        const bateLocalizacao =
            localizacoesSelecionadas.length === 0 ||
            localizacoesSelecionadas.includes(vaga.estado);

        return bateTipo && bateArea && bateLocalizacao;

    });

    return (
        <>
            <main>

                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>

                    <span>
                        {vagasFiltradas.length}{" "}
                        {vagasFiltradas.length === 1 ? "vaga" : "vagas"}
                        {" "} - atualizado agora
                    </span>
                </div>

                {vagasFiltradas.length === 0 ? (

                    <div className="empty_state">
                        <p>Nenhuma vaga encontrada</p>
                    </div>

                ) : (

                    vagasFiltradas.map((vaga) => (

                        <VagasCard
                            id={vaga.id}
                            key={vaga.id}
                            empresa={vaga.empresa}
                            cargo={vaga.cargo}
                            salario={vaga.salario}
                            modelo={vaga.modelo}
                            area={vaga.area}
                            estado={vaga.estado}
                            publicada={vaga.publicada}
                        />

                    ))

                )}

            </main>

            <aside>

                <div className="conteudo__header">
                    <h3>Filtros</h3>

                    <a className="limpar" href="#limpar"  onClick={limparFiltros}>
                        limpar
                    </a>
                </div>

                <div className="conteudo__filter">
                    <p>Tipo de vaga</p>

                    {TIPOS_VAGA.map((tipo, index) => {

                        const idInput = `ck-tipo-${index}`;

                        return (
                            <label key={tipo} htmlFor={idInput}>
                                <input
                                    type="checkbox"
                                    id={idInput}
                                    checked={tiposSelecionados.includes(tipo)}
                                    onChange={() =>
                                        toggleItem(
                                            tipo,
                                            tiposSelecionados,
                                            setTiposSelecionados
                                        )
                                    }
                                />

                                {" "}{tipo}
                            </label>
                        );

                    })}
                </div>

                <div className="conteudo__filter">
                    <p>Área</p>

                    {AREAS_VAGA.map((area, index) => {

                        const idInput = `ck-area-${index}`;

                        return (
                            <label key={area} htmlFor={idInput}>
                                <input
                                    type="checkbox"
                                    id={idInput}
                                    checked={areasSelecionadas.includes(area)}
                                    onChange={() =>
                                        toggleItem(
                                            area,
                                            areasSelecionadas,
                                            setAreasSelecionadas
                                        )
                                    }
                                />

                                {" "}{area}
                            </label>
                        );

                    })}
                </div>

                <div className="conteudo__filter">
                    <p>Localização</p>

                    {LOCALIZACOES_VAGA.map((estado, index) => {

                        const idInput = `ck-local-${index}`;

                        return (
                            <label key={estado} htmlFor={idInput}>
                                <input
                                    type="checkbox"
                                    id={idInput}
                                    checked={localizacoesSelecionadas.includes(estado)}
                                    onChange={() =>
                                        toggleItem(
                                            estado,
                                            localizacoesSelecionadas,
                                            setLocalizacoesSelecionadas
                                        )
                                    }
                                />

                                {" "}{estado}
                            </label>
                        );

                    })}
                </div>

            </aside>
        </>
    );

}

export default Vagas;