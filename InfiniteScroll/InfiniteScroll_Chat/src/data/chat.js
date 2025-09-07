const chat = [
  {
    id: 1,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'oi jeferson, tudo bem? vi numa publicação que vc tá vendendo uma capivara de pelúcia. achei super legal e fiquei interessado, ainda tá disponível?',
    },
    sentDate: '2025-08-17T14:20:00Z',
  },
  {
    id: 2,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'olá natanael! tudo certo por aqui sim, e contigo? sim, ela ainda tá comigo. é uma capivara de pelúcia média, bem macia e nova, nunca foi usada. posso te mandar uma foto se quiser ver melhor.',
    },
    sentDate: '2025-08-17T14:33:00Z',
  },
  {
    id: 3,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'ah legal! manda sim, queria ver como ela é. já me conquistou só pela ideia kkk',
    },
    sentDate: '2025-08-17T14:35:12Z',
  },
  {
    id: 4,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'image',
      value: 'capivara-pelucia-frente.png',
    },
    sentDate: '2025-08-17T14:37:41Z',
  },
  {
    id: 5,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'essa é ela. comprei há uns meses atrás mas acabei não usando. tá guardada desde então. tem mais ou menos 30 cm de comprimento e é feita com um tecido bem fofinho.',
    },
    sentDate: '2025-08-17T14:38:02Z',
  },
  {
    id: 6,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'cara, que capivara sensacional hahaha. tá em ótimo estado mesmo. qual valor vc tá pedindo nela?',
    },
    sentDate: '2025-08-17T15:10:17Z',
  },
  {
    id: 7,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'então, tô vendendo por R$ 60. se você estiver por são paulo capital, posso combinar a entrega pessoalmente pra facilitar.',
    },
    sentDate: '2025-08-17T15:15:42Z',
  },
  {
    id: 8,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'ótimo, o preço tá justo sim. eu moro na zona oeste, mais precisamente perto do butantã. dá pra gente combinar de se encontrar em algum ponto intermediário se for melhor pra vc.',
    },
    sentDate: '2025-08-18T09:03:10Z',
  },
  {
    id: 9,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'show, essa semana estarei pela região da avenida paulista por conta do trabalho. se vc conseguir passar por lá, posso levar comigo e te entregar sem problemas.',
    },
    sentDate: '2025-08-18T09:25:08Z',
  },
  {
    id: 10,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'ótimo, consigo sim. sexta no fim da tarde eu tô livre. se vc puder nesse horário, a gente já acerta tudo',
    },
    sentDate: '2025-08-19T10:12:00Z',
  },
  {
    id: 11,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'fechado! sexta no fim da tarde então. eu te aviso certinho quando estiver chegando por lá. vc prefere pagar por pix na hora ou fazer antes?',
    },
    sentDate: '2025-08-19T10:45:39Z',
  },
  {
    id: 12,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'pode ser pix na hora, sem problemas. obrigado pela disposição e por guardar ela até lá :)',
    },
    sentDate: '2025-08-19T11:01:23Z',
  },
  {
    id: 13,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'tranquilo! vou levar numa sacolinha pra facilitar. até sexta então, qualquer coisa só me chamar por aqui',
    },
    sentDate: '2025-08-19T11:05:58Z',
  },
  {
    id: 14,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'fala natanael! tô aqui na paulista, em frente ao metrô consolação, de camiseta azul. me avisa quando estiver perto :)',
    },
    sentDate: '2025-08-22T17:10:00Z',
  },
  {
    id: 15,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'opa, tô chegando! te vejo aí em 5 min. tô com uma mochila preta, camiseta cinza 👍',
    },
    sentDate: '2025-08-22T17:12:27Z',
  },
  {
    id: 16,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value: 'show, tô aqui te esperando. capivara tá embalada direitinho kkkk',
    },
    sentDate: '2025-08-22T17:13:05Z',
  },
  {
    id: 17,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'entregue com sucesso! obrigado mesmo, jeferson. segue o comprovante do pix aí abaixo:',
    },
    sentDate: '2025-08-22T17:40:44Z',
  },
  {
    id: 18,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'file',
      value: 'comprovante-pix-capivara.pdf',
    },
    sentDate: '2025-08-22T17:41:00Z',
  },
  {
    id: 19,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'recebido aqui, tudo certo! valeu mesmo, natanael. espero que a capivara faça sucesso por aí kkk',
    },
    sentDate: '2025-08-22T17:42:12Z',
  },
  {
    id: 20,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'cara, ela já tá virando mascote oficial aqui em casa 😂. olha só isso:',
    },
    sentDate: '2025-08-23T09:12:19Z',
  },
  {
    id: 21,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'image',
      value: 'capivara-pelucia-sofa.jpg',
    },
    sentDate: '2025-08-23T09:12:40Z',
  },
  {
    id: 22,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'image',
      value: 'capivara-pelucia-gato.png',
    },
    sentDate: '2025-08-23T09:12:57Z',
  },
  {
    id: 23,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'hahaha sensacional! na segunda foto parece que o gato tá até com ciúmes. fico feliz que ela tenha encontrado um bom lar 😂',
    },
    sentDate: '2025-08-23T09:15:30Z',
  },
  {
    id: 24,
    user: 'Natanael Azevedo',
    account: '@natanael.azevedo',
    message: {
      type: 'text',
      value:
        'com certeza! valeu mais uma vez pelo negócio tranquilo. se algum dia tiver outra coisa nesse estilo, pode me avisar.',
    },
    sentDate: '2025-08-23T09:18:52Z',
  },
  {
    id: 25,
    user: 'Jeferson Lima Ponifra',
    account: '@jeferson.ponifra',
    message: {
      type: 'text',
      value:
        'opa, pode deixar! vou salvar seu contato aqui. grande abraço, natanael! 😄',
    },
    sentDate: '2025-08-23T09:21:07Z',
  },
];

export default chat;
