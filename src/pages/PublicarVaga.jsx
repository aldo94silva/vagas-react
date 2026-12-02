
import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import '../style/PublicarVaga.css';

function PublicarVaga() {

    const navigate = useNavigate();

    const [formulario, setFormulario] = useState({
        empresa: '',
        cargo: '',
        salario: '',
        modelo: '',
        area: '',
        estado: '',
        descricao: '',
        requisitos: '',
        email: ''
    });

    function handleChange(e) {

        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });

    }

    function handleSubmit(e) {

        e.preventDefault();

        const vagasSalvas = JSON.parse(
            localStorage.getItem('vagasList') || '[]'
        );

        const novaVaga = {
            id: Date.now(),
            ...formulario,
            publicada: 'Agora',

            requisitos: formulario.requisitos
                .split('\n')
                .filter(item => item.trim() !== ''),

            beneficios: []
        };

        const novaLista = [
            ...vagasSalvas,
            novaVaga
        ];

        localStorage.setItem(
            'vagasList',
            JSON.stringify(novaLista)
        );

        navigate('/Home');

    }

    return (

        <div className="publicar-container">

            <div className="publicar-header">

                <Link to="/">
                    ← Voltar para Home
                </Link>

                <h1>Publique uma oportunidade</h1>

                <p>
                    Encontre os melhores profissionais para sua empresa.
                    Preencha as informações abaixo.
                </p>

            </div>

            <form
                onSubmit={handleSubmit}
                className="publicar-form"
            >

                <div className="campo">

                    <label>Nome da empresa</label>

                    <input
                        type="text"
                        name="empresa"
                        value={formulario.empresa}
                        onChange={handleChange}
                        placeholder="Ex: OpenBoard"
                        required
                    />

                </div>

                <div className="campo">

                    <label>Nome do cargo</label>

                    <input
                        type="text"
                        name="cargo"
                        value={formulario.cargo}
                        onChange={handleChange}
                        placeholder="Ex: Desenvolvedor Backend"
                        required
                    />

                </div>

                <div className="campo">

                    <label>Salário</label>

                    <input
                        type="text"
                        name="salario"
                        value={formulario.salario}
                        onChange={handleChange}
                        placeholder="Ex: R$ 4.000 - R$ 6.000"
                    />

                </div>

                <div className="campo">

                    <label>Modelo de trabalho</label>

                    <select
                        name="modelo"
                        value={formulario.modelo}
                        onChange={handleChange}
                        required
                    >

                        <option value="">Selecione</option>
                        <option value="Efetivo">Efetivo</option>
                        <option value="Estágio">Estágio</option>
                        <option value="PJ">PJ</option>
                        <option value="CLT/PJ">CLT/PJ</option>
                        <option value="Remoto">Remoto</option>
                        <option value="Híbrido">Híbrido</option>
                        <option value="Presencial">Presencial</option>
                        <option value="Meio período">Meio período</option>

                    </select>

                </div>

                <div className="campo">

                    <label>Área profissional</label>

                    <select
                        name="area"
                        value={formulario.area}
                        onChange={handleChange}
                        required
                    >

                        <option value="">Selecione</option>
                        <option value="Engenharia">Engenharia</option>
                        <option value="Design">Design</option>
                        <option value="Gestão">Gestão</option>

                    </select>

                </div>

                <div className="campo">

                    <label>Estado</label>

                    <select
                        name="estado"
                        value={formulario.estado}
                        onChange={handleChange}
                        required
                    >

                        <option value="">Selecione</option>
                        <option value="São Paulo">São Paulo</option>
                        <option value="Santa Catarina">Santa Catarina</option>
                        <option value="Rio Grande do Sul">Rio Grande do Sul</option>

                    </select>

                </div>

                <div className="campo campo-completo">

                    <label>Descrição da vaga</label>

                    <textarea
                        name="descricao"
                        value={formulario.descricao}
                        onChange={handleChange}
                        placeholder="Descreva as atividades e responsabilidades..."
                        required
                    />

                </div>

                <div className="campo campo-completo">

                    <label>Requisitos</label>

                    <textarea
                        name="requisitos"
                        value={formulario.requisitos}
                        onChange={handleChange}
                        placeholder="Informe os requisitos. Coloque cada requisito em uma linha."
                        required
                    />

                </div>

                <div className="campo campo-completo">

                    <label>E-mail para candidatura</label>

                    <input
                        type="email"
                        name="email"
                        value={formulario.email}
                        onChange={handleChange}
                        placeholder="rh@empresa.com"
                        required
                    />

                </div>

                <button
                    type="submit"
                    className="btn-publicar"
                >
                    Publicar oportunidade
                </button>

            </form>

        </div>

    );

}

export default PublicarVaga;
