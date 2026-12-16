# Corrigir a deduplicação de InitiateCheckout

## O que a análise confirmou

- `src/hooks/useTracking.ts` já gera um identificador por evento e o envia como `eventID` ao Pixel e como `event_id` para `/api/meta-capi`.
- `src/lib/metaCapi.ts` já valida esse identificador e inclui `event_id` dentro de `data[0]`, junto de `event_name`. Isso também se aplica a `InitiateCheckout`.
- A rota exige `META_CAPI_TOKEN`, mas esse segredo não consta na configuração consultada. Não há conexão Meta disponível na lista de conexões consultada.
- O registro recente da prévia mostra um `PageView` com identificador, mas a resposta do servidor é `{"sent":false}`. Esse registro não comprova o recebimento de `InitiateCheckout` pela Meta.
- A inicialização própria do Pixel apenas adiciona chamadas à fila; não encaminha chamadas posteriores para `callMethod` quando o SDK está pronto.
- O Auxiliar de carga oficial confirma que `event_id` é recomendado para deduplicação. Consultar essa página não equivale a enviar ou validar um evento real.

Não está confirmado que o alerta da Meta venha desta versão do site: também pode envolver uma versão publicada anterior ou outro emissor, como o checkout. A correção não deve adicionar um segundo identificador independente.

## Passo a passo

1. **Confirmar a origem do alerta.** Inspecionar a versão publicada e, após conectar a Meta, conferir a origem dos eventos de início de checkout. Separar eventos desta página dos enviados pela Cakto ou por outra integração; não alterar integrações externas sem evidência.
2. **Garantir o par correto.** Preservar um único identificador por ação, com `event_name: "InitiateCheckout"` e `event_id` na carga do servidor exatamente igual ao `eventID` do Pixel. Corrigir o encaminhamento da fila do Pixel para que chamadas depois do carregamento também sejam enviadas.
3. **Habilitar o envio do servidor.** Conectar a Meta ao projeto e configurar o envio autenticado conforme essa conexão. Substituir a dependência atual do segredo ausente pelo envio autorizado da conexão. Sem conexão concluída, deixar a validação de recebimento explicitamente pendente, sem simular sucesso.
4. **Respeitar a autorização do visitante.** Aplicar a permissão de publicidade existente aos dois envios e verificá-la no servidor. Não ampliar a coleta de dados nem criar novos eventos para resolver a deduplicação. Remover caminhos que contornem a recusa, caso encontrados durante a correção.
5. **Verificar os dois botões corretos.** Testar o botão da oferta e a barra fixa do celular. Os demais botões continuam apenas levando à oferta, sem disparar `InitiateCheckout`. Manter preço, textos, visual e destino do checkout.
6. **Validar na Meta.** Conferir a estrutura no Auxiliar de carga e usar Testar eventos para comparar nome e identificador do par navegador/servidor. Publicar a correção após os testes e conferir o site publicado. Recebimento e deduplicação só serão declarados confirmados quando houver evidência na Meta; a atualização do alerta pode não ser imediata.

## Detalhes técnicos e testes

- Arquivos envolvidos: `src/hooks/useTracking.ts`, `src/lib/metaCapi.ts`, `src/routes/api.meta-capi.ts` e testes relacionados. Ajustes de consentimento ficam limitados aos caminhos de envio envolvidos.
- Adicionar teste específico de `InitiateCheckout` que confirme a preservação exata de `event_id` até `data[0]`.
- Testar a rejeição de identificador ausente ou inválido, o encaminhamento do Pixel antes/depois do SDK carregar e a igualdade entre o identificador do navegador e o da requisição ao servidor.
- Testar que ações distintas geram identificadores distintos e que uma eventual repetição de envio do mesmo evento não cria um novo identificador.
- Testar bloqueio após recusa e ausência de eventos nos botões que apenas rolam até a oferta.
- Conferir erros de compilação e observar as requisições no navegador sem registrar credenciais ou dados pessoais.

## Dependências e limites

A confirmação pela Meta depende de concluir a conexão e ter acesso a Testar eventos. Os registros consultados não permitem atribuir o alerta a um emissor específico nem confirmar a deduplicação atual.

Manter evidências de consentimento, conferir restrições do conjunto de dados no Gerenciador de Eventos, aceitar os Termos das Ferramentas Empresariais e informar o compartilhamento com a Meta e como retirar a autorização.
