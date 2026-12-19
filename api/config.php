<?php
/*
 * Configuração do e-mail de cadastro do simulador.
 * Troque os dois endereços abaixo antes de publicar.
 */
return [
    // Para onde vão os dados do cliente quando ele libera o simulador.
    'email_loja' => 'CONFIGURAR@seudominio.com.br',

    // Remetente do aviso. Use um e-mail que exista no mesmo domínio do site
    // (ex.: site@lcveiculos.com.br); muitas hospedagens recusam outro remetente.
    'email_remetente' => 'CONFIGURAR@seudominio.com.br',

    // Limite de envios por IP para evitar abuso.
    'max_envios' => 5,
    'janela_segundos' => 600,
];
