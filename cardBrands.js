const CARD_BRANDS = [
  {
    name: "visa",
    regex: /^4/,
    image: "assets/brands/visa.png",
    message: "Visa: ganhe 2% de cashback nesta compra!"
  },
  {
    name: "mastercard",
    regex: /^(5[1-5]|2[2-7])/,
    image: "assets/brands/mastercard.png",
    message: "Mastercard: você ganha 150 pontos!"
  },
  {
    name: "american express",
    regex: /^3[47]/,
    image: "assets/brands/americanexpress.png",
    message: "American Express: aproveite 3% de desconto em restaurantes!"
  },
  {
    name: "diners club",
    regex: /^3(0[0-5]|[68])/,
    image: "assets/brands/dinersclub.png",
    message: "Diners Club: obtenha acesso a salas VIP em aeroportos!"
  },
  {
    name: "discover",
    regex: /^(6011|65|64[4-9])/,
    image: "assets/brands/discover.png",
    message: "Discover: ganhe 5% de cashback em compras online!"
  },
  {
    name: "jcb",
    regex: /^(2131|1800|35)/,
    image: "assets/brands/jcb.png",
    message: "JCB: ganhe pontos extras em compras internacionais!"
  },
  {
    name: "enroute",
    regex: /^(2014|2149)/,
    image: "assets/brands/logo_enroute.webp",
    message: "EnRoute: aproveite benefícios exclusivos em viagens!"
  },
  {
    name: "voyager",
    regex: /^8699/,
    image: "assets/brands/voyager.png",
    message: "Voyager: obtenha descontos em hotéis parceiros!"
  },
  {
    name: "hipercard",
    regex: /^(606282|3841(0|4|5))/,
    image: "assets/brands/hipercard.png",
    message: "Hipercard: aproveite 1,5% de cashback em supermercados!"
  },
  {
    name: "aura",
    regex: /^5078(1[2-9]|2[0-9]|3[0-9]|4[0-9]|5[0-9]|6[0-9]|7[0-8])/,
    image: "assets/brands/aura.webp",
    message: "Aura: ganhe 200 pontos em sua próxima compra!"
  },
  {
    name: "elo",
    regex: /^(4011(78|79)|4312|4389|4514|4576|5041|5067|5090|6277|6362|6363|6504|6516|6550)/,
    image: "assets/brands/elo.png",
    message: "Elo: este cartão não é elegível para cashback."
  }
];
