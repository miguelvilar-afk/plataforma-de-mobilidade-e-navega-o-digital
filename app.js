(() => {
  "use strict";

  const samplePlaces = [
    {
      id: 1,
      name: "Cristo Redentor",
      city: "Rio de Janeiro, RJ",
      lat: -22.9519,
      lng: -43.2105,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 2,
      name: "Pão de Açúcar",
      city: "Rio de Janeiro, RJ",
      lat: -22.9486,
      lng: -43.1566,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 3,
      name: "Praia de Copacabana",
      city: "Rio de Janeiro, RJ",
      lat: -22.9711,
      lng: -43.1822,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 4,
      name: "Estádio do Maracanã",
      city: "Rio de Janeiro, RJ",
      lat: -22.9122,
      lng: -43.2302,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 5,
      name: "Museu do Amanhã",
      city: "Rio de Janeiro, RJ",
      lat: -22.8943,
      lng: -43.1797,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 6,
      name: "MASP",
      city: "São Paulo, SP",
      lat: -23.5614,
      lng: -46.6559,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 7,
      name: "Parque Ibirapuera",
      city: "São Paulo, SP",
      lat: -23.5874,
      lng: -46.6576,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 8,
      name: "Museu do Futebol",
      city: "São Paulo, SP",
      lat: -23.5476,
      lng: -46.6654,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 9,
      name: "Mercado Municipal de São Paulo",
      city: "São Paulo, SP",
      lat: -23.5418,
      lng: -46.6291,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 10,
      name: "Cataratas do Iguaçu",
      city: "Foz do Iguaçu, PR",
      lat: -25.6953,
      lng: -54.4367,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 11,
      name: "Usina de Itaipu",
      city: "Foz do Iguaçu, PR",
      lat: -25.4086,
      lng: -54.5882,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 12,
      name: "Jardim Botânico de Curitiba",
      city: "Curitiba, PR",
      lat: -25.4429,
      lng: -49.2392,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 13,
      name: "Museu Oscar Niemeyer",
      city: "Curitiba, PR",
      lat: -25.4103,
      lng: -49.2671,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 14,
      name: "Pelourinho",
      city: "Salvador, BA",
      lat: -12.9714,
      lng: -38.5108,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 15,
      name: "Elevador Lacerda",
      city: "Salvador, BA",
      lat: -12.9741,
      lng: -38.5134,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 16,
      name: "Farol da Barra",
      city: "Salvador, BA",
      lat: -13.0102,
      lng: -38.5326,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 17,
      name: "Teatro Amazonas",
      city: "Manaus, AM",
      lat: -3.1303,
      lng: -60.0234,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 18,
      name: "Encontro das Águas",
      city: "Manaus, AM",
      lat: -3.1357,
      lng: -59.9034,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 19,
      name: "Congresso Nacional",
      city: "Brasília, DF",
      lat: -15.7997,
      lng: -47.864,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 20,
      name: "Catedral Metropolitana de Brasília",
      city: "Brasília, DF",
      lat: -15.7984,
      lng: -47.8755,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 21,
      name: "Praça dos Três Poderes",
      city: "Brasília, DF",
      lat: -15.8007,
      lng: -47.8615,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 22,
      name: "Rua Coberta",
      city: "Gramado, RS",
      lat: -29.3783,
      lng: -50.8738,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 23,
      name: "Catedral de Pedra",
      city: "Canela, RS",
      lat: -29.363,
      lng: -50.8107,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 24,
      name: "Usina do Gasômetro",
      city: "Porto Alegre, RS",
      lat: -30.0344,
      lng: -51.2416,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 25,
      name: "Beto Carrero World",
      city: "Penha, SC",
      lat: -26.8002,
      lng: -48.6156,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 26,
      name: "Parque Unipraias",
      city: "Balneário Camboriú, SC",
      lat: -27.0054,
      lng: -48.6117,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 27,
      name: "Mercado Público de Florianópolis",
      city: "Florianópolis, SC",
      lat: -27.5954,
      lng: -48.5499,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 28,
      name: "Centro Histórico de Ouro Preto",
      city: "Ouro Preto, MG",
      lat: -20.3856,
      lng: -43.5035,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 29,
      name: "Inhotim",
      city: "Brumadinho, MG",
      lat: -20.1246,
      lng: -44.2198,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 30,
      name: "Praça da Liberdade",
      city: "Belo Horizonte, MG",
      lat: -19.9325,
      lng: -43.9387,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 31,
      name: "Igreja São Francisco de Assis da Pampulha",
      city: "Belo Horizonte, MG",
      lat: -19.8581,
      lng: -43.9785,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 32,
      name: "Santuário Nacional de Aparecida",
      city: "Aparecida, SP",
      lat: -22.8492,
      lng: -45.2339,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 33,
      name: "Gruta do Lago Azul",
      city: "Bonito, MS",
      lat: -21.1436,
      lng: -56.587,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 34,
      name: "Parque das Nações Indígenas",
      city: "Campo Grande, MS",
      lat: -20.4509,
      lng: -54.5717,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 35,
      name: "Parque Nacional da Chapada dos Guimarães",
      city: "Chapada dos Guimarães, MT",
      lat: -15.46,
      lng: -55.75,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 36,
      name: "Baía do Sancho",
      city: "Fernando de Noronha, PE",
      lat: -3.8546,
      lng: -32.4433,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 37,
      name: "Marco Zero",
      city: "Recife, PE",
      lat: -8.0631,
      lng: -34.8711,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 38,
      name: "Instituto Ricardo Brennand",
      city: "Recife, PE",
      lat: -8.0663,
      lng: -34.9646,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 39,
      name: "Piscinas Naturais de Porto de Galinhas",
      city: "Ipojuca, PE",
      lat: -8.5065,
      lng: -35.0051,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 40,
      name: "Praia de Ponta Negra",
      city: "Natal, RN",
      lat: -5.8811,
      lng: -35.1714,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 41,
      name: "Dunas de Genipabu",
      city: "Extremoz, RN",
      lat: -5.7002,
      lng: -35.1978,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 42,
      name: "Orla de Atalaia",
      city: "Aracaju, SE",
      lat: -10.984,
      lng: -37.039,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 43,
      name: "Praia de Pajuçara",
      city: "Maceió, AL",
      lat: -9.666,
      lng: -35.713,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 44,
      name: "Praia de Tambaú",
      city: "João Pessoa, PB",
      lat: -7.1152,
      lng: -34.8251,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 45,
      name: "Centro Dragão do Mar de Arte e Cultura",
      city: "Fortaleza, CE",
      lat: -3.7226,
      lng: -38.526,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 46,
      name: "Jericoacoara",
      city: "Jijoca de Jericoacoara, CE",
      lat: -2.7975,
      lng: -40.5148,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 47,
      name: "Parque Nacional dos Lençóis Maranhenses",
      city: "Barreirinhas, MA",
      lat: -2.53,
      lng: -43.12,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 48,
      name: "Centro Histórico de São Luís",
      city: "São Luís, MA",
      lat: -2.5297,
      lng: -44.3028,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 49,
      name: "Estação das Docas",
      city: "Belém, PA",
      lat: -1.4507,
      lng: -48.5044,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 50,
      name: "Mercado Ver-o-Peso",
      city: "Belém, PA",
      lat: -1.4523,
      lng: -48.5032,
      category: "tourism",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 51,
      name: "Alter do Chão",
      city: "Santarém, PA",
      lat: -2.504,
      lng: -54.9545,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 52,
      name: "Parque Nacional da Serra da Capivara",
      city: "São Raimundo Nonato, PI",
      lat: -8.84,
      lng: -42.55,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 53,
      name: "Parque Nacional da Chapada dos Veadeiros",
      city: "Alto Paraíso de Goiás, GO",
      lat: -14.14,
      lng: -47.52,
      category: "nature",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 54,
      name: "Praça Cívica",
      city: "Goiânia, GO",
      lat: -16.6799,
      lng: -49.255,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    },
    {
      id: 55,
      name: "Convento da Penha",
      city: "Vila Velha, ES",
      lat: -20.329,
      lng: -40.284,
      category: "culture",
      verified: "Destaque turístico",
      updated: "Acessibilidade a confirmar",
      features: {
        stepFree: null, elevator: null, accessibleToilet: null, tactile: null,
        braille: null, signLanguage: null, quiet: null, accessibleParking: null,
        guideDog: null, visualAlerts: null, hearingLoop: null
      },
      notes: "Ponto turístico real no Brasil. Os recursos de acessibilidade ainda não foram confirmados neste marcador; ao aproximar o mapa, o AcessoMapa tenta carregar dados públicos do OpenStreetMap para locais da região.",
      featured: true
    }
  ];

  const featureLabels = {
    stepFree: "♿ Entrada sem degraus",
    elevator: "🛗 Elevador",
    accessibleToilet: "🚻 Banheiro acessível",
    tactile: "🦯 Piso tátil",
    braille: "🔤 Braille",
    signLanguage: "🤟 Língua de sinais",
    quiet: "🔇 Ambiente tranquilo",
    accessibleParking: "🅿️ Vaga PCD",
    guideDog: "🐕‍🦺 Cão-guia",
    visualAlerts: "🔔 Recursos visuais",
    hearingLoop: "🦻 Loop de indução"
  };

  const categoryNames = {
    transport: "Transporte",
    health: "Saúde",
    food: "Alimentação",
    education: "Educação",
    culture: "Cultura",
    service: "Serviços",
    tourism: "Ponto turístico",
    nature: "Natureza"
  };

  const categoryIcons = {
    transport: "🚇",
    health: "🏥",
    food: "🍽️",
    education: "🏫",
    culture: "🏛️",
    service: "🏢",
    tourism: "📸",
    nature: "🌿"
  };

  const savedContributions = JSON.parse(localStorage.getItem("acessomapaContributions") || "[]")
    .filter(place => place.lat >= -34 && place.lat <= 6 && place.lng >= -74 && place.lng <= -32);
  let liveOsmPlaces = [];
  let places = [...samplePlaces, ...savedContributions];

  const BRAZIL_BOUNDS = L.latLngBounds([[-34.2, -74.3], [5.5, -32.0]]);
  const map = L.map("map", {
    zoomControl: true,
    minZoom: 3,
    maxBounds: BRAZIL_BOUNDS.pad(0.08),
    maxBoundsViscosity: 0.85
  });
  map.fitBounds(BRAZIL_BOUNDS, { padding: [12, 12] });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  const markersLayer = L.layerGroup().addTo(map);
  let selectedCategory = "all";
  let mapVisible = true;
  let voiceRecognition = null;
  let voiceEnabled = false;
  let selectedPlaceId = null;
  let selectedMarker = null;
  let userLocation = null;
  let userLocationLayer = null;
  let distanceLine = null;
  const markerById = new Map();

  const el = (id) => document.getElementById(id);

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[char]));
  }

  function isAvailable(value) {
    return value === true || value === "limited";
  }

  function accessibilityScore(place) {
    return Object.values(place.features || {}).reduce((total, value) => {
      if (value === true) return total + 1;
      if (value === "limited") return total + 0.5;
      return total;
    }, 0);
  }

  function knownAccessibilityCount(place) {
    return Object.values(place.features || {}).filter(value => value !== null && value !== undefined).length;
  }

  function scoreClass(score, known = 1) {
    if (!known) return "score-unknown";
    if (score >= 7) return "score-high";
    if (score >= 4) return "score-mid";
    return "score-low";
  }

  function scoreLabel(score, known = 1) {
    if (!known) return "Acessibilidade não informada";
    if (score >= 7) return "Muitos recursos";
    if (score >= 4) return "Alguns recursos";
    return "Poucos recursos";
  }

  function markerIcon(place, isSelected = false) {
    const score = accessibilityScore(place);
    const known = knownAccessibilityCount(place);
    const icon = categoryIcons[place.category] || "📍";
    const countText = known ? String(Math.round(score * 10) / 10) : "?";
    return L.divIcon({
      className: `a11y-marker ${scoreClass(score, known)}${isSelected ? " is-selected" : ""}`,
      html: `<span class="marker-inner" aria-hidden="true">${icon}</span><span class="marker-count" aria-hidden="true">${countText}</span>`,
      iconSize: [42, 42],
      iconAnchor: [21, 38],
      popupAnchor: [0, -38]
    });
  }

  function distanceKm(a, b) {
    const R = 6371;
    const dLat = (b.lat - a.lat) * Math.PI / 180;
    const dLng = (b.lng - a.lng) * Math.PI / 180;
    const lat1 = a.lat * Math.PI / 180;
    const lat2 = b.lat * Math.PI / 180;
    const x = Math.sin(dLat / 2) ** 2 + Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
    return 2 * R * Math.asin(Math.sqrt(x));
  }

  function updateDistance(place) {
    const card = el("distanceCard");
    if (!userLocation || !place) {
      card.hidden = true;
      if (distanceLine) {
        map.removeLayer(distanceLine);
        distanceLine = null;
      }
      return;
    }

    const target = { lat: place.lat, lng: place.lng };
    const km = distanceKm(userLocation, target);
    const text = km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(km < 10 ? 1 : 0)} km`;
    card.innerHTML = `<strong>📏 ${text} em linha reta</strong><span>Da sua localização até ${escapeHtml(place.name)}. Não representa uma rota de navegação.</span>`;
    card.hidden = false;

    if (distanceLine) map.removeLayer(distanceLine);
    distanceLine = L.polyline([[userLocation.lat, userLocation.lng], [place.lat, place.lng]], {
      color: "#155eef",
      weight: 3,
      dashArray: "8 8",
      opacity: .7
    }).addTo(map);
  }

  function fitVisibleResults() {
    const filtered = visiblePlaces();
    if (!filtered.length) return;
    const bounds = L.latLngBounds(filtered.map(p => [p.lat, p.lng]));
    map.fitBounds(bounds.pad(.24), { maxZoom: 12 });
  }

  function updateSelectedMarker() {
    markerById.forEach((marker, id) => {
      const place = places.find(item => item.id === id);
      if (place) marker.setIcon(markerIcon(place, id === selectedPlaceId));
    });
    selectedMarker = selectedPlaceId ? markerById.get(selectedPlaceId) : null;
  }

  function getActiveNeeds() {
    return [...document.querySelectorAll(".need-filter:checked")].map(input => input.value);
  }

  function matchesFilters(place) {
    const activeNeeds = getActiveNeeds();
    const categoryOk = selectedCategory === "all" || place.category === selectedCategory;
    const needsOk = activeNeeds.every(key => isAvailable(place.features?.[key]));
    const query = el("searchInput").value.trim().toLowerCase();
    const text = `${place.name} ${place.city} ${categoryNames[place.category] || ""}`.toLowerCase();
    const searchOk = !query || text.includes(query);
    return categoryOk && needsOk && searchOk;
  }

  function visiblePlaces() {
    return places.filter(matchesFilters);
  }

  function renderPlaces({ fit = false } = {}) {
    const filtered = visiblePlaces();
    markersLayer.clearLayers();
    markerById.clear();

    const list = el("placeList");
    list.innerHTML = "";
    el("visibleCount").textContent = String(filtered.length);

    filtered.forEach(place => {
      const score = accessibilityScore(place);
      const known = knownAccessibilityCount(place);
      const marker = L.marker([place.lat, place.lng], {
        title: place.name,
        alt: `Marcador de ${place.name}, ${place.city}. ${known ? `${score} recursos de acessibilidade registrados` : "acessibilidade ainda não informada"}.`,
        icon: markerIcon(place, place.id === selectedPlaceId),
        riseOnHover: true
      });

      marker.bindPopup(`
        <strong class="map-popup-title">${escapeHtml(categoryIcons[place.category] || "📍")} ${escapeHtml(place.name)}</strong>
        <span>${escapeHtml(place.city)}</span><br>
        <span class="map-popup-score">♿ ${known ? `${score}/${Object.keys(featureLabels).length}` : "Acessibilidade não informada"} · ${escapeHtml(scoreLabel(score, known))}</span><br>
        <button class="popup-details map-popup-button" data-id="${place.id}" type="button">Ver acessibilidade</button>
      `);

      marker.on("click", () => {
        selectedPlaceId = place.id;
        updateSelectedMarker();
      });

      marker.on("popupopen", () => {
        setTimeout(() => {
          document.querySelectorAll(".popup-details").forEach(button => {
            button.addEventListener("click", () => selectPlace(Number(button.dataset.id)));
          });
        }, 0);
      });

      marker.addTo(markersLayer);
      markerById.set(place.id, marker);

      const article = document.createElement("article");
      article.className = `place-card${place.id === selectedPlaceId ? " is-selected" : ""}`;
      article.dataset.placeId = String(place.id);
      const badges = Object.entries(place.features)
        .filter(([, value]) => isAvailable(value))
        .slice(0, 4)
        .map(([key]) => `<span class="badge">${featureLabels[key]}</span>`)
        .join("");

      article.innerHTML = `
        <div class="place-card-top">
          <div>
            <h4>${escapeHtml(place.name)}</h4>
            <p>${escapeHtml(place.city)} · ${escapeHtml(categoryNames[place.category] || "Local")}</p>
          </div>
          <span class="place-category-icon" aria-hidden="true">${categoryIcons[place.category] || "📍"}</span>
        </div>
        <span class="place-score"><span class="legend-dot ${scoreClass(score, known)}" aria-hidden="true">A</span>${known ? `${score}/${Object.keys(featureLabels).length} recursos · ${scoreLabel(score, known)}` : "Acessibilidade ainda não informada"}</span>
        <div class="badges">${badges}</div>
        <button class="btn btn-outline place-select" data-id="${place.id}" type="button">
          Ver acessibilidade
        </button>
      `;
      list.appendChild(article);
    });

    list.querySelectorAll(".place-select").forEach(button => {
      button.addEventListener("click", () => selectPlace(Number(button.dataset.id)));
    });

    el("resultsSummary").textContent = `${filtered.length} lugares encontrados.`;

    if (!filtered.length) {
      list.innerHTML = `<p>Nenhum lugar corresponde aos filtros atuais.</p>`;
    } else if (fit) {
      fitVisibleResults();
    }
  }


  function osmBoolean(value) {
    if (value === "yes" || value === "designated") return true;
    if (value === "limited") return "limited";
    if (value === "no") return false;
    return null;
  }

  function osmCategory(tags) {
    if (["museum", "gallery"].includes(tags.tourism)) return "culture";
    if (["viewpoint"].includes(tags.tourism)) return "nature";
    if (["zoo", "aquarium", "theme_park", "attraction"].includes(tags.tourism)) return "tourism";
    if (tags.historic) return "culture";
    if (tags.leisure === "park" || tags.natural) return "nature";
    return "tourism";
  }

  function osmFeatureSet(tags) {
    const parkingDisabled = tags["capacity:disabled"] && Number(tags["capacity:disabled"]) > 0;
    return {
      stepFree: osmBoolean(tags.wheelchair),
      elevator: osmBoolean(tags.elevator),
      accessibleToilet: osmBoolean(tags["toilets:wheelchair"]),
      tactile: osmBoolean(tags.tactile_paving),
      braille: osmBoolean(tags.braille || tags["information:braille"]),
      signLanguage: osmBoolean(tags.sign_language || tags["communication:sign_language"]),
      quiet: null,
      accessibleParking: parkingDisabled ? true : osmBoolean(tags["parking:disabled"]),
      guideDog: osmBoolean(tags.guide_dogs || tags["access:guide_dogs"]),
      visualAlerts: null,
      hearingLoop: osmBoolean(tags.hearing_loop)
    };
  }

  let osmLoadTimer = null;
  let lastOsmQueryKey = "";
  let osmAbortController = null;

  async function loadOsmTourismForView() {
    if (map.getZoom() < 10) {
      el("osmStatus").textContent = "Aproxime o mapa para carregar mais pontos turísticos da região.";
      return;
    }

    const bounds = map.getBounds();
    const center = bounds.getCenter();
    if (!BRAZIL_BOUNDS.contains(center)) return;

    const south = Math.max(bounds.getSouth(), -34.2);
    const west = Math.max(bounds.getWest(), -74.3);
    const north = Math.min(bounds.getNorth(), 5.5);
    const east = Math.min(bounds.getEast(), -32.0);

    const latSpan = north - south;
    const lngSpan = east - west;
    if (latSpan * lngSpan > 2.5) {
      el("osmStatus").textContent = "Aproxime um pouco mais para buscar atrações locais.";
      return;
    }

    const queryKey = [south, west, north, east].map(v => v.toFixed(2)).join(",");
    if (queryKey === lastOsmQueryKey) return;
    lastOsmQueryKey = queryKey;

    if (osmAbortController) osmAbortController.abort();
    osmAbortController = new AbortController();

    el("osmStatus").textContent = "Buscando pontos turísticos reais desta área…";

    const q = `[out:json][timeout:18];
      (
        nwr["tourism"~"attraction|museum|gallery|viewpoint|zoo|theme_park|aquarium"](${south},${west},${north},${east});
        nwr["historic"](${south},${west},${north},${east});
        nwr["leisure"="park"]["name"](${south},${west},${north},${east});
      );
      out center tags 120;`;

    const endpoints = [
      "https://overpass-api.de/api/interpreter",
      "https://overpass.kumi.systems/api/interpreter"
    ];

    let data = null;
    for (const endpoint of endpoints) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: "data=" + encodeURIComponent(q),
          signal: osmAbortController.signal
        });
        if (!response.ok) throw new Error("Falha Overpass");
        data = await response.json();
        break;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }

    if (!data) {
      el("osmStatus").textContent = "Não foi possível carregar atrações adicionais agora. Os destaques do Brasil continuam disponíveis.";
      return;
    }

    const parsed = data.elements
      .map(item => {
        const tags = item.tags || {};
        const lat = item.lat ?? item.center?.lat;
        const lng = item.lon ?? item.center?.lon;
        const name = tags.name || tags["name:pt"];
        if (!name || lat == null || lng == null) return null;

        return {
          id: 900000000 + Number(String(item.id).slice(-8)),
          osmId: `${item.type}/${item.id}`,
          name,
          city: tags["addr:city"] || tags["addr:municipality"] || tags["addr:state"] || "Brasil",
          lat,
          lng,
          category: osmCategory(tags),
          verified: "Dados públicos do OpenStreetMap",
          updated: "Consulte o local antes da visita",
          features: osmFeatureSet(tags),
          notes: "Informações de acessibilidade exibidas somente quando existem tags públicas no OpenStreetMap. 'Não informado' não significa que o recurso não existe.",
          liveOsm: true
        };
      })
      .filter(Boolean)
      .filter((place, index, arr) =>
        arr.findIndex(other =>
          other.name.toLowerCase() === place.name.toLowerCase() &&
          Math.abs(other.lat - place.lat) < 0.0005 &&
          Math.abs(other.lng - place.lng) < 0.0005
        ) === index
      )
      .slice(0, 100);

    liveOsmPlaces = parsed;
    places = [...samplePlaces, ...savedContributions, ...liveOsmPlaces];
    renderPlaces();
    el("osmStatus").textContent = `${parsed.length} atrações adicionais carregadas nesta área. Dê mais zoom ou mova o mapa para explorar.`;
  }

  function scheduleOsmLoad() {
    clearTimeout(osmLoadTimer);
    osmLoadTimer = setTimeout(loadOsmTourismForView, 650);
  }

  function selectPlace(id) {
    const place = places.find(item => item.id === id);
    if (!place) return;

    selectedPlaceId = id;
    updateSelectedMarker();
    document.querySelectorAll(".place-card").forEach(card => {
      card.classList.toggle("is-selected", Number(card.dataset.placeId) === id);
    });
    updateDistance(place);

    const accessibility = Object.entries(featureLabels).map(([key, label]) => {
      const value = place.features?.[key];
      let text = "❔ Não informado";
      let aria = "Não informado";
      if (value === true) {
        text = "✅ Sim";
        aria = "Disponível";
      } else if (value === "limited") {
        text = "⚠️ Parcial";
        aria = "Disponibilidade parcial";
      } else if (value === false) {
        text = "❌ Não";
        aria = "Não disponível";
      }
      return `
        <div class="access-item">
          <span>${label}</span>
          <strong aria-label="${aria}">${text}</strong>
        </div>`;
    }).join("");

    el("selectedPlace").innerHTML = `
      <h3>${escapeHtml(place.name)}</h3>
      <p><strong>${escapeHtml(place.city)}</strong> · ${escapeHtml(categoryNames[place.category] || "Local")}</p>
      <p><strong>Status:</strong> ${escapeHtml(place.verified)} · ${escapeHtml(place.updated)}</p>
      <p>${escapeHtml(place.notes || "")}</p>
      <div class="access-grid">${accessibility}</div>
      <p><strong>Importante:</strong> confirme informações críticas diretamente com o local antes de uma viagem.</p>
    `;

    map.flyTo([place.lat, place.lng], Math.max(map.getZoom(), 14), {
      animate: !prefersReducedMotion(),
      duration: .65
    });
    const marker = markerById.get(id);
    if (marker) marker.openPopup();
    document.querySelector("#lugares").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  function prefersReducedMotion() {
    return document.documentElement.classList.contains("a11y-reduce-motion") ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      el("voiceStatus").textContent = "Leitura em voz alta não é suportada neste navegador.";
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 1;
    window.speechSynthesis.speak(utterance);
  }

  function pageText() {
    const main = document.querySelector("main").cloneNode(true);
    main.querySelectorAll("script, style, button, input, select, textarea").forEach(node => node.remove());
    return main.innerText.replace(/\s+/g, " ").trim().slice(0, 12000);
  }

  function stopSpeaking() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  function initVoiceCommands() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      el("voiceStatus").textContent = "Comandos de voz não são suportados neste navegador.";
      return;
    }

    voiceRecognition = new Recognition();
    voiceRecognition.lang = "pt-BR";
    voiceRecognition.continuous = true;
    voiceRecognition.interimResults = false;

    voiceRecognition.onresult = event => {
      const command = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
      el("voiceStatus").textContent = `Comando ouvido: ${command}`;
      handleVoiceCommand(command);
    };

    voiceRecognition.onerror = event => {
      el("voiceStatus").textContent = `Erro no reconhecimento de voz: ${event.error}`;
      voiceEnabled = false;
      el("toggleVoice").textContent = "🎙️ Comandos de voz";
    };

    voiceRecognition.onend = () => {
      if (voiceEnabled) {
        try { voiceRecognition.start(); } catch (_) {}
      }
    };
  }

  function handleVoiceCommand(command) {
    const routes = [
      { words: ["início", "inicio"], target: "#inicio" },
      { words: ["mapa"], target: "#mapa" },
      { words: ["lugares", "recursos"], target: "#lugares" },
      { words: ["comunidade", "contato"], target: "#comunidade" },
      { words: ["ajuda", "inclusão", "inclusao"], target: "#ajuda" }
    ];

    const route = routes.find(item => item.words.some(word => command.includes(word)));
    if (route) {
      document.querySelector(route.target)?.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      return;
    }

    if (command.includes("ler página") || command.includes("ler pagina")) {
      speak(pageText());
    } else if (command.includes("parar leitura") || command.includes("parar voz") || command === "parar") {
      stopSpeaking();
    } else if (command.includes("aumentar fonte")) {
      applyPreferences({ ...loadPreferences(), fontSize: "130" });
    } else if (command.includes("alto contraste")) {
      applyPreferences({ ...loadPreferences(), contrast: "high" });
    } else if (command.includes("modo foco")) {
      applyPreferences({ ...loadPreferences(), focusMode: true });
    } else if (command.includes("rolar para baixo")) {
      window.scrollBy({ top: window.innerHeight * .75, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    } else if (command.includes("rolar para cima")) {
      window.scrollBy({ top: -window.innerHeight * .75, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    } else {
      el("voiceStatus").textContent = `Não reconheci uma ação para: ${command}`;
    }
  }

  const defaultPreferences = {
    fontSize: "100",
    contrast: "normal",
    colorMode: "normal",
    reduceMotion: false,
    focusMode: false,
    underlineLinks: false,
    largeTargets: false,
    autoRead: false
  };

  function loadPreferences() {
    try {
      return { ...defaultPreferences, ...JSON.parse(localStorage.getItem("acessomapaPreferences") || "{}") };
    } catch (_) {
      return { ...defaultPreferences };
    }
  }

  function applyPreferences(prefs) {
    const html = document.documentElement;
    html.style.fontSize = `${prefs.fontSize}%`;

    [
      "a11y-high-contrast", "a11y-dark", "a11y-reduce-motion",
      "a11y-focus-mode", "a11y-underline-links", "a11y-large-targets",
      "color-protanopia", "color-deuteranopia", "color-tritanopia", "color-grayscale"
    ].forEach(cls => html.classList.remove(cls));

    if (prefs.contrast === "high") html.classList.add("a11y-high-contrast");
    if (prefs.contrast === "dark") html.classList.add("a11y-dark");
    if (prefs.reduceMotion) html.classList.add("a11y-reduce-motion");
    if (prefs.focusMode) html.classList.add("a11y-focus-mode");
    if (prefs.underlineLinks) html.classList.add("a11y-underline-links");
    if (prefs.largeTargets) html.classList.add("a11y-large-targets");
    if (prefs.colorMode !== "normal") html.classList.add(`color-${prefs.colorMode}`);

    localStorage.setItem("acessomapaPreferences", JSON.stringify(prefs));
  }

  function fillDialog(prefs) {
    el("fontSizeSetting").value = prefs.fontSize;
    el("contrastSetting").value = prefs.contrast;
    el("colorSetting").value = prefs.colorMode;
    el("reduceMotionSetting").checked = prefs.reduceMotion;
    el("focusModeSetting").checked = prefs.focusMode;
    el("underlineLinksSetting").checked = prefs.underlineLinks;
    el("largeTargetsSetting").checked = prefs.largeTargets;
    el("autoReadSetting").checked = prefs.autoRead;
  }

  function dialogPreferences() {
    return {
      fontSize: el("fontSizeSetting").value,
      contrast: el("contrastSetting").value,
      colorMode: el("colorSetting").value,
      reduceMotion: el("reduceMotionSetting").checked,
      focusMode: el("focusModeSetting").checked,
      underlineLinks: el("underlineLinksSetting").checked,
      largeTargets: el("largeTargetsSetting").checked,
      autoRead: el("autoReadSetting").checked
    };
  }

  function applyProfile(profile) {
    const prefs = loadPreferences();
    const button = document.querySelector(`[data-profile="${profile}"]`);
    const pressed = button?.getAttribute("aria-pressed") === "true";
    if (button) button.setAttribute("aria-pressed", String(!pressed));

    if (profile === "vision") {
      prefs.fontSize = "130";
      prefs.contrast = "high";
      prefs.underlineLinks = true;
      prefs.largeTargets = true;
    }
    if (profile === "hearing") {
      prefs.reduceMotion = true;
      prefs.largeTargets = true;
    }
    if (profile === "mobility" || profile === "motor") {
      prefs.largeTargets = true;
      prefs.underlineLinks = true;
    }
    if (profile === "cognitive") {
      prefs.focusMode = true;
      prefs.reduceMotion = true;
      prefs.fontSize = "115";
    }
    if (profile === "color") {
      prefs.contrast = "high";
      prefs.underlineLinks = true;
    }

    applyPreferences(prefs);
    fillDialog(prefs);
  }

  document.querySelectorAll(".profile-button").forEach(button => {
    button.setAttribute("aria-pressed", "false");
    button.addEventListener("click", () => applyProfile(button.dataset.profile));
  });

  document.querySelectorAll(".need-filter").forEach(input => {
    input.addEventListener("change", () => renderPlaces({ fit: true }));
  });

  document.querySelectorAll(".chip").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".chip").forEach(chip => chip.classList.remove("active"));
      button.classList.add("active");
      selectedCategory = button.dataset.category;
      renderPlaces({ fit: true });
    });
  });

  el("searchForm").addEventListener("submit", event => {
    event.preventDefault();
    renderPlaces({ fit: true });
    document.querySelector("#mapa").scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
  });

  el("startReading").addEventListener("click", () => speak(pageText()));
  el("stopReading").addEventListener("click", stopSpeaking);

  el("toggleVoice").addEventListener("click", () => {
    if (!voiceRecognition) initVoiceCommands();
    if (!voiceRecognition) return;

    voiceEnabled = !voiceEnabled;
    if (voiceEnabled) {
      try { voiceRecognition.start(); } catch (_) {}
      el("toggleVoice").textContent = "🛑 Parar comandos de voz";
      el("voiceStatus").textContent = "Comandos de voz ativados.";
    } else {
      voiceRecognition.stop();
      el("toggleVoice").textContent = "🎙️ Comandos de voz";
      el("voiceStatus").textContent = "Comandos de voz desativados.";
    }
  });

  el("locateMe").addEventListener("click", () => {
    if (!navigator.geolocation) {
      el("voiceStatus").textContent = "Geolocalização não suportada neste navegador.";
      return;
    }
    el("voiceStatus").textContent = "Solicitando sua localização...";
    navigator.geolocation.getCurrentPosition(
      position => {
        const { latitude, longitude } = position.coords;
        userLocation = { lat: latitude, lng: longitude };
        map.flyTo([latitude, longitude], 14, { animate: !prefersReducedMotion(), duration: .7 });
        if (userLocationLayer) map.removeLayer(userLocationLayer);
        userLocationLayer = L.circleMarker([latitude, longitude], {
          radius: 10,
          color: "#ffffff",
          weight: 4,
          fillColor: "#155eef",
          fillOpacity: 1
        }).addTo(map).bindPopup("📍 Sua localização aproximada").openPopup();
        if (selectedPlaceId) {
          updateDistance(places.find(item => item.id === selectedPlaceId));
        }
        el("voiceStatus").textContent = "Localização aproximada encontrada.";
      },
      () => {
        el("voiceStatus").textContent = "Não foi possível acessar sua localização.";
      },
      { enableHighAccuracy: false, timeout: 10000 }
    );
  });

  el("fitResults").addEventListener("click", fitVisibleResults);

  el("resetWorld").addEventListener("click", () => {
    map.flyTo([15, 0], 2, { animate: !prefersReducedMotion(), duration: .8 });
  });

  el("expandMap").addEventListener("click", () => {
    const stage = el("mapStage");
    const expanded = stage.classList.toggle("is-expanded");
    document.body.classList.toggle("map-expanded", expanded);
    el("expandMap").setAttribute("aria-pressed", String(expanded));
    el("expandMap").textContent = expanded ? "✕ Fechar mapa ampliado" : "⛶ Ampliar mapa";
    setTimeout(() => map.invalidateSize(), 80);
  });

  el("toggleMapList").addEventListener("click", () => {
    mapVisible = !mapVisible;
    el("map").hidden = !mapVisible;
    el("toggleMapList").textContent = mapVisible ? "📋 Alternar mapa/lista" : "🗺️ Mostrar mapa";
    if (mapVisible) setTimeout(() => map.invalidateSize(), 0);
  });

  el("openA11y").addEventListener("click", () => {
    fillDialog(loadPreferences());
    el("a11yDialog").showModal();
  });

  el("saveA11y").addEventListener("click", () => {
    const prefs = dialogPreferences();
    applyPreferences(prefs);
    el("a11yDialog").close();
    if (prefs.autoRead) {
      speak("Preferências de acessibilidade salvas. A leitura automática será usada após interações futuras nesta página.");
    }
  });

  el("resetA11y").addEventListener("click", () => {
    applyPreferences(defaultPreferences);
    fillDialog(defaultPreferences);
  });

  el("reportForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const contribution = {
      id: Date.now(),
      name: form.get("placeName"),
      city: form.get("cityName"),
      lat: 0,
      lng: 0,
      category: "service",
      verified: "Contribuição local",
      updated: new Date().toLocaleDateString("pt-BR"),
      features: Object.fromEntries(Object.keys(featureLabels).map(key => [key, false])),
      notes: `${form.get("reportType")}. ${form.get("notes") || ""}`.trim(),
      unlocated: true
    };

    const featureMap = {
      "Sem degraus": "stepFree",
      "Elevador": "elevator",
      "Banheiro acessível": "accessibleToilet",
      "Piso tátil": "tactile",
      "Braille": "braille",
      "Atendimento em língua de sinais": "signLanguage",
      "Ambiente tranquilo": "quiet",
      "Vaga PCD": "accessibleParking"
    };

    form.getAll("features").forEach(label => {
      if (featureMap[label]) contribution.features[featureMap[label]] = true;
    });

    const existing = JSON.parse(localStorage.getItem("acessomapaContributions") || "[]");
    existing.push(contribution);
    localStorage.setItem("acessomapaContributions", JSON.stringify(existing));

    el("reportStatus").textContent =
      "Contribuição salva neste navegador. Como não há backend/geocodificação neste protótipo, ela não foi adicionada ao mapa mundial.";
    event.currentTarget.reset();
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && el("mapStage").classList.contains("is-expanded")) {
      el("mapStage").classList.remove("is-expanded");
      document.body.classList.remove("map-expanded");
      el("expandMap").setAttribute("aria-pressed", "false");
      el("expandMap").textContent = "⛶ Ampliar mapa";
      setTimeout(() => map.invalidateSize(), 80);
    }
    if (event.altKey && event.key.toLowerCase() === "a") {
      event.preventDefault();
      fillDialog(loadPreferences());
      el("a11yDialog").showModal();
    }
    if (event.altKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      speak(pageText());
    }
    if (event.altKey && event.key.toLowerCase() === "p") {
      event.preventDefault();
      stopSpeaking();
    }
  });

  map.on("moveend", scheduleOsmLoad);
  map.on("zoomend", scheduleOsmLoad);

  applyPreferences(loadPreferences());
  renderPlaces();
  el("osmStatus").textContent = "Aproxime o mapa em uma cidade brasileira para carregar ainda mais pontos turísticos reais.";

  // SVG filters inserted for color-vision modes.
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.position = "absolute";
  svg.style.width = "0";
  svg.style.height = "0";
  svg.innerHTML = `
    <filter id="protanopia"><feColorMatrix type="matrix" values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"/></filter>
    <filter id="deuteranopia"><feColorMatrix type="matrix" values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"/></filter>
    <filter id="tritanopia"><feColorMatrix type="matrix" values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"/></filter>
  `;
  document.body.appendChild(svg);
})();
