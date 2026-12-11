# LC Veículos — Site institucional

Site institucional da **LC Veículos**, garagem especializada em seminovos em Ribeirão Preto/SP
(Av. Cel. Quito Junqueira, 529 – Campos Elíseos).

Site estático (HTML + CSS + JavaScript puro). Não precisa de build: pode ser publicado em
qualquer hospedagem (Hostinger, GitHub Pages, Netlify, Vercel etc.).

## Estrutura

```
index.html            Página única com todas as seções
assets/css/style.css  Estilos (identidade: vermelho #E30613, preto e branco)
assets/js/main.js     Menu, WhatsApp, cards de veículos, "aberto agora"
assets/img/           Logo e fotos extraídas do Instagram @veiculos.lc
```

## Seções

1. Hero: "Especialistas em seminovos", com chamadas para o estoque e a avaliação do carro
2. Pilares: confiança, veículos selecionados, transparência
3. Serviços: venda, compra, troca, consignação e financiamento
4. Destaques do estoque (cards gerados pelo JS)
5. Consignação em 3 passos
6. Faixa de financiamento
7. Entregas de chaves ("Mais uma família satisfeita")
8. Endereço, horários, mapa e indicador "aberto agora"
9. Chamada final e rodapé

## Como editar

- **Carros em destaque:** edite a lista `ESTOQUE` no início de `assets/js/main.js`
  (marca, modelo, ano, km, preço, imagem e itens).
- **WhatsApp:** constante `WHATSAPP` em `assets/js/main.js`. Todo elemento com
  `data-wa="mensagem"` vira um link de WhatsApp com essa mensagem.
- **Horários:** `index.html` (seção `#contato`), o JSON-LD no `<head>` e a função
  "Aberto agora" no `main.js`.

## Rodar localmente

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

## Pendências recomendadas

- Logo em alta resolução (SVG ou PNG) enviado pelo cliente. O logo atual foi recortado
  da foto de perfil do Instagram, que tem só 150 px.
- Fotos originais em alta resolução da loja e dos veículos.
- Confirmar o estoque atual, as condições de financiamento e o domínio final (para as
  tags canonical/OG).
