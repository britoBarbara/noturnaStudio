# 🦇 Estúdio Noturna — Digital Hub & Quote Triage

Plataforma web e hub de conversão desenvolvido para estúdios de tatuagem coletivos e artistas residentes, unindo curadoria de portfólio por estilo, agenda de *guest spots*, catálogo de *flashes* e triagem automatizada de orçamentos.

🔗 **Live Demo:** [Acesse o protótipo na Vercel](https://noturna-studio.vercel.app/)

---

## 🎯 O Problema & A Solução

Estúdios coletivos e tatuadores independentes frequentemente concentram toda a operação nas DMs do Instagram, o que mistura divulgação de eventos, dúvidas recorrentes e pedidos de orçamento incompletos.

Esta aplicação resolve esse gargalo através de:
* **Diretório de Residentes com Filtro por Estilo:** Navegação rápida por especialidade (*Cybertribal, Blackwork, Neo-Trad, Abstrato, Ornamental*) com modal de portfólio e status de agenda em tempo real.
* **Radar de Guests (*Noturna Convida*):** Vitrine dedicada para temporadas de artistas convidados e reservas antecipadas.
* **Catálogo Interativo de Flashes:** Exibição de artes disponíveis com dimensões, valores fixos e pré-preenchimento automático no fluxo de reserva.
* **Triagem Inteligente de Orçamentos:** Formulário guiado que coleta ideia, região do corpo, tamanho (cm), histórico de cobertura e disponibilidade, gerando um resumo estruturado pronto para envio via WhatsApp.

---

## 🏗️ Arquitetura & Stack Técnica

O front-end foi estruturado seguindo separação de responsabilidades (`components`, `data`, `services`, `types`) para operar inicialmente com dados mockados e escalar de forma transparente para uma **API REST Multi-Tenant (Java / Spring Boot + PostgreSQL)**:

* **Core:** React + TypeScript + Vite
* **Estilização:** CSS modularizado com Design System Neo-Brutalista / Pop-Underground
* **Camada de Serviços (`src/services`):** Abstração desacoplada preparada para consumo de endpoints REST (`GET /api/v1/tenants/{slug}` e `POST /api/v1/quotes`)
* **Segurança & Boas Práticas:** Validação e sanitização de inputs, encoding seguro de parâmetros de URL (`encodeURIComponent`), proteção em links externos (`noopener noreferrer`) e variáveis de ambiente isoladas (`.env.example`).

---

## 🚀 Como rodar localmente

```bash
# Clone o repositório
git clone [https://github.com/britoBarbara/estudio-noturna-hub.git](https://github.com/britoBarbara/estudio-noturna-hub.git)

# Acesse a pasta do projeto
cd estudio-noturna-hub

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
