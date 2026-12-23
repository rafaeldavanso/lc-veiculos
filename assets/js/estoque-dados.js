/* LC Veículos — estoque
   Lista usada na página Estoque, nos destaques da página inicial e no simulador.
   Para incluir um carro, copie um bloco e troque os dados. Para tirar um carro vendido,
   apague o bloco dele.

   Campos:
     marca, modelo, versao   aparecem no card; "marca" e "modelo" alimentam os filtros
     ano, km, preco          números sem ponto (ex.: 40900)
     cambio, combustivel     opcionais: deixe vazio ('') quando o anúncio não informar
     tipo                    etiqueta da foto (Hatch, Sedã, Picape...)
     nota                    opcional: aviso curto sobre o carro
     itens                   até 3 itens de destaque
     img                     caminho da foto sem a extensão (precisa de .jpg e .webp)
     publicado               data do anúncio (aaaa-mm-dd), usada em "Mais recentes"
     destaque                true para aparecer na página inicial

   Dados conferidos nas publicações do Instagram @veiculos.lc em 23/12/2026. */
window.LC_ESTOQUE = [
  {
    marca: 'Chevrolet',
    modelo: 'Montana',
    versao: 'LS 1.4 Prata',
    ano: 2013,
    km: 98940,
    preco: 40900,
    cambio: '',
    combustivel: '',
    tipo: 'Picape',
    nota: 'Em preparação, com desconto: faltam a pintura e o acabamento.',
    itens: ['Direção hidráulica', 'Vidros e travas elétricos', 'Airbags e freios ABS'],
    img: 'assets/img/chevrolet-montana-ls-2013',
    publicado: '2026-12-21',
    destaque: true
  },
  {
    marca: 'Renault',
    modelo: 'Sandero Stepway',
    versao: '1.6 SCe',
    ano: 2019,
    km: 82189,
    preco: 53900,
    cambio: '',
    combustivel: '',
    tipo: 'Hatch',
    nota: '',
    itens: ['Ar-condicionado', 'Direção eletro-hidráulica', 'Vidros e retrovisores elétricos'],
    img: 'assets/img/renault-sandero-stepway-2019',
    publicado: '2026-11-23',
    destaque: true
  },
  {
    marca: 'Volkswagen',
    modelo: 'Fox',
    versao: '1.6 Plus Prata',
    ano: 2007,
    km: 268635,
    preco: 28900,
    cambio: '',
    combustivel: '',
    tipo: 'Hatch',
    nota: '',
    itens: ['Ar-condicionado', 'Direção hidráulica', 'Vidros elétricos'],
    img: 'assets/img/vw-fox-plus-2007',
    publicado: '2026-11-10',
    destaque: false
  },
  {
    marca: 'Fiat',
    modelo: 'Palio',
    versao: 'Fire Economy Branco',
    ano: 2013,
    km: 203645,
    preco: 35900,
    cambio: '',
    combustivel: '',
    tipo: 'Hatch',
    nota: '',
    itens: ['Ar-condicionado', 'Direção hidráulica', 'Airbags e freios ABS'],
    img: 'assets/img/fiat-palio-fire-2013',
    publicado: '2026-11-06',
    destaque: false
  },
  {
    marca: 'Ford',
    modelo: 'Fiesta',
    versao: '1.6 Flex Branco',
    ano: 2012,
    km: 149436,
    preco: 35900,
    cambio: '',
    combustivel: 'Flex',
    tipo: 'Hatch',
    nota: '',
    itens: ['Ar-condicionado', 'Direção hidráulica', 'Airbags e freios ABS'],
    img: 'assets/img/ford-fiesta-2012',
    publicado: '2026-10-24',
    destaque: false
  },
  {
    marca: 'Nissan',
    modelo: 'Versa',
    versao: '1.6 SL CVT Prata',
    ano: 2020,
    km: 68000,
    preco: 65000,
    cambio: 'Automático',
    combustivel: '',
    tipo: 'Sedã',
    nota: '',
    itens: ['Bancos em couro', 'Câmera de ré', 'Ar digital automático'],
    img: 'assets/img/nissan-versa-sl-2020',
    publicado: '2026-10-15',
    destaque: false
  }
];
