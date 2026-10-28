import './App.css'

function App() {

  return (
    <div>
      <header>
        <h1>OpenBoard</h1>
        <div>
          <a href="">Entrar</a>
          <button className="btn">Publicar Vaga - $299</button>
        </div>
      </header>

      <section className="hero">
        <h2>As melhores vagas em startups de tecnologia</h2>
        <p>Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras</p>
        <button id="bt" className="btn cta">Publicar Vaga - $299</button>
      </section>

      <div className="conteudo">
        <main>
          <div className="conteudo__header">
            <h2>Últimas vagas</h2>
            <span>7 vagas - atualizado agora</span>
          </div>

          <div className="card">
            <div className="card__avatar">
              V
            </div>
            <div className="card__text">
              <p>Vercel</p>
              <h3 className="card__title">Full-stack Enginner </h3>
              <span className="card__badge">R$20k - R$30k</span>
              <span className="card__badge">Remoto</span>
            </div>
            <div className="card__actions">
              <span>2h</span>
              <a href="">candidatar-se</a>
            </div>
          </div>

          <div className="card">
            <div className="card__avatar card__avatar--grey">
              V
            </div>
            <div className="card__text">
              <p>Vercel</p>
              <h3 className="card__title">Full-stack Enginner </h3>
              <span className="card__badge">R$20k - R$30k</span>
              <span className="card__badge">Remoto</span>
            </div>
            <div className="card__actions">
              <span>2h</span>
              <a href="">candidatar-se</a>
            </div>
          </div>

        </main>

        <aside>
          <div className="conteudo__header">
            <h3>Filtros</h3>
            <a href="">limpar</a>
          </div>

          <div className="conteudo__filter">
            <p>Tipo de vaga</p>

            <label for="ck-efetivo">
              <input type="checkbox" name="ck-efetivo" id="ck-efetivo"/> Efetivo
            </label>
            <label for="ck-estagio">
              <input type="checkbox" name="ck-estagio" id="ck-estagio"/> Estágio
            </label>
            <label for="ck-meio">
              <input type="checkbox" name="ck-meio" id="ck-meio"/> Meio período
            </label>
          </div>
          <div className="conteudo__filter">
            <p>Área</p>

            <label for="ck-engenharia">
              <input type="checkbox" name="ck-engenharia" id="ck-engenharia"/> Engenharia
            </label>
            <label for="ck-design">
              <input type="checkbox" name="ck-design" id="ck-design"/> Design
            </label>
            <label for="ck-gestao">
              <input type="checkbox" name="ck-gestao" id="ck-gestao"/> Gestão
            </label>
          </div>
          <div className="conteudo__filter">
            <p>Localização</p>

            <label for="ck-sp">
              <input type="checkbox" name="ck-sp" id="ck-sp"/> São Paulo
            </label>
            <label for="ck-sc">
              <input type="checkbox" name="ck-sc" id="ck-sc"/> Santa Catarina
            </label>
            <label for="ck-rs">
              <input type="checkbox" name="ck-rs" id="ck-rs"/> Rio Grande do Sul
            </label>
          </div>
        </aside>
      </div>

      <section className="hero">
        <h2>Vagas novas, toda quinta-feira</h2>
        <p>Um resumo curto das melhores vagas direto no seu inbox</p>
        <form action="">
          <input className="form__input" type="email" name="email" id="email" placeholder="seu@email.com"/>
            <button className="btn" type="submit">Assinar</button>
        </form>
      </section>

      <section className="hero">
        <h2>Quem já usa o OpenBoard</h2>
        <p>Depoimentos de recrutadores e candidadtos que já fecharam vaga por aqui.</p>

        <div className="depoimentos">
          <div>
            <p>Encontrei minha vaga atual scrollando num sábado.Aplicação em dois cliques</p>
            <span>Lucas Vergara</span>
            <span>Software enginner - SATC</span>
          </div>

          <div>
            <p>Encontrei minha vaga atual scrollando num sábado.Aplicação em dois cliques</p>
            <span>Lucas Vergara</span>
            <span>Software enginner - SATC</span>
          </div>

          <div>
            <p>Encontrei minha vaga atual scrollando num sábado.Aplicação em dois cliques</p>
            <span>Lucas Vergara</span>
            <span>Software enginner - SATC</span>
          </div>
        </div>

      </section>


      <footer>
        <p>OpenBoard 2026 todos os direitos reservados</p>

        <nav>
          <a href="">Entrar</a>
          <a href="">Publicar Vaga</a>
          <a href="">Sobre</a>
          <a href="">Privacidade</a>
        </nav>

      </footer>
    </div>
  )
}

export default App
