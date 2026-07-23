### Regras da aplicação

- Deve ser possível criar um usuário
- Deve ser possível identificar o usuário entre as requisições
- Deve ser possível registrar uma refeição feita, com as seguintes informações:

  _As refeições devem ser relacionadas a um usuário._

  - Nome
  - Descrição
  - Data e Hora
  - Está dentro ou não da dieta

- Deve ser possível editar uma refeição, podendo alterar todos os dados acima
- Deve ser possível apagar uma refeição
- Deve ser possível listar todas as refeições de um usuário
- Deve ser possível visualizar uma única refeição
- Deve ser possível recuperar as métricas de um usuário
  - Quantidade total de refeições registradas
  - Quantidade total de refeições dentro da dieta
  - Quantidade total de refeições fora da dieta
  - Melhor sequência de refeições dentro da dieta
- O usuário só pode visualizar, editar e apagar as refeições o qual ele criou

Requisitos Funcionais

Cadastro e Perfil

Cadastro de usuário (e-mail, redes sociais, etc.)
Perfil com dados pessoais: idade, sexo, altura, peso atual, peso meta
Nível de atividade física
Restrições alimentares (vegetariano, vegano, intolerâncias, alergias)
Objetivo (emagrecer, ganhar massa, manter peso, saúde geral)

Plano Alimentar

Cálculo automático de necessidade calórica diária (TMB + fator de atividade)
Geração de plano alimentar personalizado
Biblioteca de alimentos com informações nutricionais (calorias, macros, micros)
Possibilidade de trocar refeições/alimentos dentro do plano
Sugestão de receitas

Registro Diário (Diário Alimentar)

Registro de refeições consumidas (manual ou por busca em banco de dados)
Leitor de código de barras para produtos industrializados
Registro de água ingerida
Registro de exercícios físicos

Acompanhamento e Progresso

Gráficos de evolução de peso
Acompanhamento de macros (proteína, carboidrato, gordura)
Histórico de refeições
Fotos de progresso (opcional)
Medidas corporais (cintura, quadril, etc.)

Engajamento

Lembretes/notificações (refeições, água, pesagem)
Metas e conquistas (gamificação)
Integração com wearables (smartwatch, balança inteligente)

Social/Suporte

Comunidade ou grupos de apoio
Chat com nutricionista/coach (se for modelo premium)
Compartilhamento de progresso
Requisitos Não Funcionais
Desempenho: resposta rápida nas buscas de alimentos
Segurança: proteção de dados pessoais e de saúde (LGPD)
Disponibilidade: funcionamento offline parcial (registro sem internet, sincroniza depois)
Usabilidade: interface simples e intuitiva
Escalabilidade: suportar crescimento de usuários e banco de alimentos
Compatibilidade: iOS e Android (nativo ou multiplataforma)
Integrações: APIs de bancos de alimentos (ex: TACO, USDA), Google Fit, Apple Health
Requisitos de Negócio (se for comercial)
Modelo de monetização (freemium, assinatura, anúncios)
Painel administrativo para gestão de conteúdo
Analytics de uso para tomada de decisão
