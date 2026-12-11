---
title: "Crypto Price Search + TokenLoupe"
description: "API REST em Java e Spring Boot que consulta dados de criptomoedas na CoinGecko, com cadastro e login via JWT, e o TokenLoupe: frontend em React com painel de mercado, gráficos e conversor."
highlights: 
  - "Camada cliente isolada: só ela conhece a CoinGecko, converte as respostas (snake_case → camelCase) e traduz os erros HTTP em respostas da API (404, 429, 503)."
  - "Cache em memória (Spring Cache + Caffeine) com TTL por endpoint. Erros não entram no cache e requisições simultâneas geram uma única chamada, poupando a cota de 100 chamadas/min do plano gratuito."
  - "Segurança com Spring Security, JWT e BCrypt. Erros no formato ProblemDetail (RFC 9457), e os parâmetros são validados antes de chamar a API externa."
  - "TokenLoupe: frontend em React + TypeScript com painel de mercado, gráficos históricos, índice Fear & Greed, conversor de moedas e versão em português e inglês."
  - "91 testes automatizados (JUnit 5, Mockito, MockMvc e H2) e Docker Compose subindo MySQL, API e frontend com um comando."
tech: ["Java 21", "Spring Boot", "Spring Security", "JWT", "MySQL", "Flyway", "Caffeine", "Swagger/OpenAPI", "JUnit 5", "Docker", "React", "TypeScript"]
category: backend
featured: true
repo: "https://github.com/Guui360gpa/crypto-price-search-api-client"
video:
  src: "/videos/crypto-coin.mp4"
  poster: "/videos/crypto-coin-poster.webp"
  caption: "Crypto Price Search"
order: 1
---
