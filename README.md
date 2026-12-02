# OpenBoard

Dupla: Aldo Vanio
       Luiz Henrique

## Melhorias de design

- **Tela de Login redesenhada:** card centralizado com título de boas-vindas, campos com ícones (e-mail e senha, via `lucide-react`) e link "Cadastre-se".
- **Página de Detalhes da vaga com layout próprio:** Header e Footer, cargo e empresa em destaque, informações organizadas (área, modelo, estado e salário) e seções separadas para Descrição, Requisitos e Benefícios.
- **Botão Candidatar-se com feedback visual:** ao clicar, o botão muda para "Candidatura Enviada" e aparece uma caixa de confirmação estilizada com o nome do cargo e da empresa.
- **Página Publicar Vaga estilizada:** formulário em grade, com campos de largura total para os textos longos (descrição, requisitos e e-mail) e link para voltar à Home.
- **Destaque visual nos erros do formulário:** os campos que ficaram vazios ganham borda vermelha, e as mensagens de erro (vermelho) e de sucesso (verde) aparecem logo acima do botão.
- **VagaCard com mais informações:** badges de salário, modelo, estado e área em cada card.

## Melhorias de funcionalidade

- **Base de vagas ampliada:** de 3 para 10 vagas, com tipos (Efetivo, Estágio, PJ, CLT/PJ, Meio período e Remoto), áreas (Engenharia, Design e Gestão) e estados (SP, SC e RS) variados, para demonstrar os filtros e o Empty State.
- **Novos campos no modelo de vaga:** `estado`, `descricao`, `requisitos` e `beneficios`. Os campos originais foram todos mantidos.
- **Filtro por Localização funcionando:** usa o campo `estado` da vaga, com a mesma regra dos outros filtros (OR dentro do grupo e AND entre grupos).
- **Contador com singular e plural:** mostra "1 vaga" ou "X vagas", de acordo com o resultado do filtro.
- **Validação detalhada no Publicar Vaga:** a mensagem de erro lista o nome de cada campo que ficou vazio, e o destaque some quando o usuário começa a digitar.
- **Newsletter funcional:** valida o e-mail (precisa ter `@`) e mostra uma mensagem de erro ou de agradecimento, sem recarregar a página.
- **Página de vaga inexistente com Header e Footer:** ao acessar `/vaga/:id` com um id que não existe, a mensagem "Vaga com ID … não encontrada" aparece dentro do layout do site.

## Como rodar o projeto

```bash
npm install
npm run dev
```

Depois, abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Rotas

| Rota | Página |
| --- | --- |
| `/` | Login |
| `/home` | Home (lista de vagas, filtros, newsletter e depoimentos) |
| `/vaga/:id` | Detalhes da vaga |
| `/publicar-vaga` | Publicar vaga |
| qualquer outra | Página 404 |

## Estrutura de pastas

```
src/
├── components/   # Header, Hero, Vagas, VagasCard, News, Depoimentos, Footer
├── pages/        # Login, Home, VagaDetalhe, PublicarVaga, Page404
├── data/         # vagas.js (lista de vagas)
└── style/        # CSS de cada página e componente
```

## Tecnologias

- React
- React Router
- Vite
- lucide-react (ícones)
