import { useState } from "react";
import vagasList from "../data/vagas.js";
import VagasCard from "./VagasCard.jsx";
import "../style/Vagas.css";

const TIPOS_VAGA = ["Efetivo", "PJ", "CLT/PJ", "Remoto"];
const AREAS_VAGA = ["Engenharia", "Design", "Gestão"];
const LOCALIZACOES_VAGA = ["São Paulo", "Santa Catarina", "Rio Grande do Sul"];

function Vagas() {
    const [tiposSelecionados, setTiposSelecionados] = useState([]);
    const [areasSelecionadas, setAreasSelecionadas] = useState([]);
    const [localizacoesSelecionadas, setLocalizacoesSelecionadas] = useState([]);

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

    const vagasFiltradas = vagasList.filter((vaga) => {

        const tipoDaVaga = vaga.tipo ?? vaga.modelo;

        const bateTipo =
            tiposSelecionados.length === 0 ||
            tiposSelecionados.includes(tipoDaVaga);

        const bateArea =
            areasSelecionadas.length === 0 ||
            areasSelecionadas.includes(vaga.area);

        const bateLocalizacao =
            localizacoesSelecionadas.length === 0 ||
            localizacoesSelecionadas.includes(vaga.localizacao);

        return bateTipo && bateArea && bateLocalizacao;
    });

    return (
        <>
            <main>
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>
                    {/* (b) Contador acompanha o filtro */}
                    <span>
                        {vagasFiltradas.length}{" "}
                        {vagasFiltradas.length === 1 ? "vaga" : "vagas"} - atualizado agora
                    </span>
                </div>

                { }
                {vagasFiltradas.length === 0 ? (
                    <div className="empty_state">
                        <p>Nenhuma Vaga Encontrada</p>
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
                    {/* (d) Limpa todos os filtros */}
                    <a href="#limpar" onClick={limparFiltros}>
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
                                        toggleItem(tipo, tiposSelecionados, setTiposSelecionados)
                                    }
                                />{" "}
                                {tipo}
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
                                        toggleItem(area, areasSelecionadas, setAreasSelecionadas)
                                    }
                                />{" "}
                                {area}
                            </label>
                        );
                    })}
                </div>

                <div className="conteudo__filter">
                    <p>Localização</p>
                    {LOCALIZACOES_VAGA.map((local, index) => {
                        const idInput = `ck-local-${index}`;
                        return (
                            <label key={local} htmlFor={idInput}>
                                <input
                                    type="checkbox"
                                    id={idInput}
                                    checked={localizacoesSelecionadas.includes(local)}
                                    onChange={() =>
                                        toggleItem(
                                            local,
                                            localizacoesSelecionadas,
                                            setLocalizacoesSelecionadas
                                        )
                                    }
                                />{" "}
                                {local}
                            </label>
                        );
                    })}
                </div>
            </aside>
        </>
    );
}

export default Vagas;