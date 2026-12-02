import { useState, useEffect } from 'react';

const vagasList = [
    {
        id: 1,
        empresa: "Tech Solutions",
        cargo: "Desenvolvedor Back-end",
        salario: "R$ 5.000,00",
        modelo: "Estágio",
        area: "Engenharia",
        estado: "São Paulo",
        publicada: "4h",
        descricao:
            "Atuação no desenvolvimento e manutenção de APIs RESTful, integração com bancos de dados relacionais e apoio na arquitetura de microsserviços da plataforma.",
        requisitos: [
            "Cursando Ciência da Computação, Engenharia de Software ou áreas correlatas",
            "Conhecimento em Node.js, Python ou Java",
            "Noções de SQL e modelagem de dados",
            "Familiaridade com Git e controle de versão"
        ],
        beneficios: [
            "Bolsa-auxílio compatível com o mercado",
            "Vale-refeição e vale-transporte",
            "Auxílio home office",
            "Plano de mentoria técnica e possibilidade de efetivação"
        ]
    },
    {
        id: 2,
        empresa: "Stark Inc.",
        cargo: "Desenvolvedor Front-end",
        salario: "R$ 7.000,00",
        modelo: "PJ",
        area: "Engenharia",
        estado: "São Paulo",
        publicada: "20h",
        descricao:
            "Desenvolvimento de interfaces responsivas e acessíveis em React, trabalhando em conjunto com o time de Design e Produto para entregar experiências rápidas aos usuários.",
        requisitos: [
            "Experiência sólida com React, JavaScript (ES6+) e CSS moderno",
            "Consumo de APIs REST e gerenciamento de estado",
            "Conhecimento em boas práticas de performance web e responsividade",
            "Vivência com metodologias ágeis (Scrum/Kanban)"
        ],
        beneficios: [
            "Horário flexível",
            "Bônus anual por metas atingidas",
            "Verba anual para cursos, livros e eventos",
            "Equipamento fornecido pela empresa"
        ]
    },
    {
        id: 3,
        empresa: "Silva`s Tech",
        cargo: "Desenvolvedor FullStack",
        salario: "R$ 10.000,00",
        modelo: "CLT/PJ",
        area: "Engenharia",
        estado: "Santa Catarina",
        publicada: "8h",
        descricao:
            "Participação ponta a ponta na criação de novas funcionalidades web, desde a modelagem no banco de dados e regras de negócio no back-end até a interface final no front-end.",
        requisitos: [
            "Experiência com React no front-end e Node.js ou C# no back-end",
            "Domínio de bancos de dados SQL (PostgreSQL ou SQL Server)",
            "Experiência com testes automatizados e CI/CD",
            "Boa comunicação para alinhamento técnico com stakeholders"
        ],
        beneficios: [
            "Plano de saúde e odontológico",
            "Vale-alimentação/refeição flexível",
            "Modelo híbrido ou remoto opcional",
            "Gympass / TotalPass"
        ]
    },
    {
        id: 4,
        empresa: "Vercel",
        cargo: "Engenheiro Full-Stack",
        salario: "R$ 20.000,00",
        modelo: "Remoto",
        area: "Engenharia",
        estado: "São Paulo",
        publicada: "10h",
        descricao:
            "Construção de aplicações web de alta escala e baixa latência, otimizando pipelines de deploy, edge functions e ferramentas voltadas para a experiência de desenvolvedores.",
        requisitos: [
            "Experiência avançada com TypeScript, React e Next.js",
            "Conhecimento profundo de arquitetura distribuída e caching",
            "Inglês avançado para colaboração com times globais",
            "Histórico de entrega em produtos SaaS de alto tráfego"
        ],
        beneficios: [
            "Trabalho 100% remoto",
            "Plano de saúde internacional sem coparticipação",
            "Stock options (participação acionária)",
            "Auxílio completo para montagem de estação de trabalho"
        ]
    },
    {
        id: 5,
        empresa: "Nubank",
        cargo: "Product Designer UI/UX",
        salario: "R$ 9.500,00",
        modelo: "Efetivo",
        area: "Design",
        estado: "São Paulo",
        publicada: "2h",
        descricao:
            "Condução de pesquisas com usuários, criação de fluxos de navegação, wireframes e protótipos de alta fidelidade para produtos financeiros digitais.",
        requisitos: [
            "Portfólio com estudos de caso de produtos digitais (web/mobile)",
            "Domínio de Figma, Design Systems e prototipação interativa",
            "Experiência com testes de usabilidade e discovery contínuo",
            "Conhecimento de diretrizes de acessibilidade (WCAG)"
        ],
        beneficios: [
            "Plano de saúde e odontológico estendido a dependentes",
            "Vale-refeição e vale-alimentação",
            "Previdência privada e participação nos lucros (PLR)",
            "Auxílio creche e licença parental estendida"
        ]
    },
    {
        id: 6,
        empresa: "iFood",
        cargo: "Product Manager Pleno",
        salario: "R$ 12.000,00",
        modelo: "Efetivo",
        area: "Gestão",
        estado: "São Paulo",
        publicada: "5h",
        descricao:
            "Definição de visão, roadmap e métricas de sucesso do produto, priorizando iniciativas de alto impacto junto às squads de engenharia, dados e design.",
        requisitos: [
            "Experiência prévia como Product Manager em produtos digitais",
            "Forte capacidade analítica e tomada de decisão baseada em dados",
            "Domínio de discovery de produto e definição de OKRs",
            "Facilidade de comunicação entre áreas técnicas e de negócio"
        ],
        beneficios: [
            "iFood Benefícios (cartão flexível)",
            "Plano de saúde, odontológico e seguro de vida",
            "Bônus anual atrelado a resultados",
            "Política de trabalho híbrido flexível"
        ]
    },
    {
        id: 7,
        empresa: "Estúdio Criativo",
        cargo: "Designer Gráfico",
        salario: "R$ 2.400,00",
        modelo: "Estágio",
        area: "Design",
        estado: "Santa Catarina",
        publicada: "12h",
        descricao:
            "Apoio na criação de identidades visuais, peças para redes sociais, apresentações institucionais e materiais gráficos digitais para clientes diversos.",
        requisitos: [
            "Cursando Design Gráfico, Publicidade ou áreas afins",
            "Conhecimento em Adobe Illustrator, Photoshop e Figma",
            "Noções de tipografia, teoria das cores e diagramação",
            "Vontade de aprender e receber feedbacks criativos"
        ],
        beneficios: [
            "Bolsa-auxílio + vale-transporte",
            "Horário reduzido compatível com a faculdade",
            "Ambiente criativo e colaborativo",
            "Acesso a assinaturas de bancos de imagens e fontes"
        ]
    },
    {
        id: 8,
        empresa: "Atlas Consultoria",
        cargo: "Analista de Projetos Ágeis",
        salario: "R$ 4.200,00",
        modelo: "Meio período",
        area: "Gestão",
        estado: "Rio Grande do Sul",
        publicada: "1d",
        descricao:
            "Facilitação de cerimônias ágeis, acompanhamento de cronogramas, remoção de impedimentos e elaboração de relatórios de progresso para projetos de tecnologia.",
        requisitos: [
            "Conhecimento prático em Scrum, Kanban e ferramentas como Jira ou Trello",
            "Organização e boa comunicação escrita e verbal",
            "Experiência com acompanhamento de indicadores e entregas",
            "Disponibilidade para atuação em meio período (4h a 6h/dia)"
        ],
        beneficios: [
            "Jornada reduzida de meio período",
            "Vale-refeição",
            "Auxílio internet e energia",
            "Certificações ágeis custeadas pela empresa"
        ]
    },
    {
        id: 9,
        empresa: "CloudCore Sistemas",
        cargo: "Engenheiro de Dados",
        salario: "R$ 11.500,00",
        modelo: "Efetivo",
        area: "Engenharia",
        estado: "Rio Grande do Sul",
        publicada: "14h",
        descricao:
            "Construção e manutenção de pipelines ETL/ELT, modelagem de Data Warehouses e garantia de qualidade e governança dos dados analíticos da empresa.",
        requisitos: [
            "Experiência sólida com Python, SQL avançado e Spark",
            "Conhecimento em ambientes cloud (AWS, GCP ou Azure)",
            "Vivência com orquestradores como Apache Airflow ou dbt",
            "Boas práticas de observabilidade e qualidade de dados"
        ],
        beneficios: [
            "Plano de saúde e odontológico sem franquia",
            "Vale-alimentação / refeição",
            "PLR semestral",
            "Plano de carreira estruturado"
        ]
    },
    {
        id: 10,
        empresa: "PixelLab",
        cargo: "UI Designer Júnior",
        salario: "R$ 3.500,00",
        modelo: "Meio período",
        area: "Design",
        estado: "Santa Catarina",
        publicada: "18h",
        descricao:
            "Criação de telas, componentes visuais e manutenção do guia de estilos de aplicações web e mobile, garantindo consistência estética e usabilidade.",
        requisitos: [
            "Domínio básico a intermediário de Figma (Auto Layout e Componentes)",
            "Portfólio com projetos de interface (acadêmicos ou freelas)",
            "Atenção a detalhes visuais, espaçamento e hierarquia",
            "Noções básicas de HTML/CSS são um diferencial"
        ],
        beneficios: [
            "Horário flexível de meio período",
            "Vale-refeição",
            "Acompanhamento direto com Designer Sênior",
            "Possibilidade de transição para período integral"
        ]
    }
];

export default vagasList;