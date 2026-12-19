# LC Veículos — Site institucional

Site institucional da **LC Veículos**, garagem especializada em seminovos em Ribeirão Preto/SP
(Av. Cel. Quito Junqueira, 529 – Campos Elíseos).

Site estático (HTML + CSS + JavaScript puro). Não precisa de build: pode ser publicado em
qualquer hospedagem (Hostinger, GitHub Pages, Netlify, Vercel etc.).

## Estrutura

```
index.html            Página única com todas as seções
politica-de-privacidade.html  Política de privacidade (LGPD) e cookies
assets/css/style.css  Estilos (identidade: vermelho #E30613, preto e branco)
assets/js/main.js     Menu, WhatsApp, cards de veículos, "aberto agora", simulador
assets/js/cookies.js  Aviso de cookies; o mapa do Google só carrega com aceite
assets/img/           Logo e fotos extraídas do Instagram @veiculos.lc
api/cadastro.php      Envia por e-mail os dados do cliente do simulador (precisa de PHP)
api/config.php        E-mail da loja e remetente (configurar antes de publicar)
```

## Seções

1. Hero: "Especialistas em seminovos", com chamadas para o estoque e a avaliação do carro
2. Pilares: confiança, veículos selecionados, transparência
3. Serviços: venda, compra, troca, consignação e financiamento
4. Destaques do estoque (cards gerados pelo JS)
5. Consignação em 3 passos
6. Simulador de financiamento (`#financiamento`)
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

## Simulador de financiamento

1. O simulador aparece borrado. Para liberar, o cliente informa nome completo,
   data de nascimento (maior de 18 anos) e CPF (dígitos verificadores conferidos;
   números repetidos como 111.111.111-11 são recusados) e marca a autorização de uso dos dados.
2. Ao liberar, o navegador envia esses dados para `api/cadastro.php`, que valida de novo
   e manda um e-mail para a loja. O simulador libera mesmo se o e-mail falhar.
3. O botão **Enviar Simulação** abre o WhatsApp da loja (constante `WHATSAPP`) com os
   dados do cliente e os valores da simulação.

**Configurar o e-mail:** em `api/config.php`, troque `email_loja` (quem recebe) e
`email_remetente` (um e-mail que exista no domínio do site, ex.: `site@seudominio.com.br`).
Enquanto estiverem como `CONFIGURAR@...`, o endpoint responde 503 e nenhum e-mail sai.

**Hospedagem:** o envio de e-mail usa a função `mail()` do PHP, então só funciona em
hospedagem com PHP (Hostinger, por exemplo). No GitHub Pages o simulador e o WhatsApp
funcionam, mas o e-mail não é enviado.

**Taxa:** `TAXA_MENSAL` em `assets/js/main.js` (padrão 1,99% ao mês, tabela Price).
Se mudar, atualize também o texto abaixo do botão no `index.html`.

## Rodar localmente

```bash
python3 -m http.server 8080
# abra http://localhost:8080
# para testar também o e-mail: php -S localhost:8080
```

## Pendências recomendadas

- Logo em alta resolução (SVG ou PNG) enviado pelo cliente. O logo atual foi recortado
  da foto de perfil do Instagram, que tem só 150 px.
- Fotos originais em alta resolução da loja e dos veículos.
- Confirmar o estoque atual, as condições de financiamento e o domínio final (para as
  tags canonical/OG).
