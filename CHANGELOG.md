# Changelog — Libras Ao Vivo

## 5.13.2 — 26/12/2026

- Texto de status inicial sem linguagem de desenvolvedor, a pedido do autor com foto da tela: sai “publique em HTTPS”, entra “Pronto para escutar. Toque em Iniciar escuta e autorize o microfone.” O aviso de contexto inseguro também virou orientação ao usuário.
- Testes ampliados para 71 verificações.

## 5.13.1 — 26/12/2026

- O laboratório do avatar também sai da tela no modo simples (na conferência da V5.13.0 o título recolhido dele ainda aparecia).

## 5.13.0 — 26/12/2026

- **Modo simples por padrão**, a pedido do autor: a tela abre só com o essencial — escuta, legenda, sinalizante, responder por voz e modo balcão. Biblioteca, cadastro de vídeos, avatar, fontes, soletrar, histórico, diagnósticos e ajustes finos ficam atrás do botão **“☰ Mostrar tudo”** no topo, que alterna para “✦ Modo simples”. A escolha fica salva no aparelho e nenhuma função foi removida.
- Testes ampliados para 70 verificações.

## 5.12.4 — 25/12/2026

- Correção da causa real do contador invisível, provada por foto do autor no rodapé da V5.12.3: o bloco do contador usava o atalho `$`, que só existe dentro do bloco principal do script; fora dele, o erro era engolido em silêncio e nem o aviso “contando acessos…” aparecia. Agora usa `document.getElementById` direto.
- Testes ampliados para 68 verificações, incluindo a proibição desse atalho fora de escopo.

## 5.12.3 — 25/12/2026

- Se o Supabase não responder mesmo após a nova tentativa, o rodapé mostra “contador indisponível agora” em vez de sumir sem explicação. Na conferência da V5.12.2 o total não apareceu e a leitura da função estourou 20s: lentidão do banco, não da página.
- Testes ampliados para 67 verificações.

## 5.12.2 — 25/12/2026

- Contador de acessos visível de verdade: o rodapé mostra “contando acessos…” enquanto espera, a leitura aguenta até 20 segundos (o Supabase estava levando 5s ou mais) e tenta uma segunda vez antes de desistir. Antes, a desistência em 8s fazia o contador sumir no celular do autor.
- Testes ampliados para 66 verificações.

## 5.12.1 — 25/12/2026

- Correção apontada pelo autor com foto do aparelho: o vídeo de exemplo “cachorro” tocava em **tela preta** no celular (arquivo original em OGV). O exemplo passou a usar a versão **WebM transcodificada pela própria Wikimedia**, com o OGV original como reserva automática em caso de falha. Crédito e licença inalterados.
- Testes ampliados para 65 verificações.

## 5.12.0 — 25/12/2026

- **Contador de acessos** discreto no rodapé, no mesmo padrão dos outros sistemas do autor: total agregado no Supabase Painel-Lima-Virtual, sem terceiros, sem IP nem cookie, no máximo uma vez por sessão, nunca em iframe. Fica oculto e nada quebra até o SQL de ativação (4 partes) ser executado no projeto.
- CSP ajustada para liberar somente o endereço do Supabase do contador.
- Testes ampliados para 64 verificações.

## 5.11.1 — 25/12/2026

- Correção apontada pelo autor: o **sinalizante em vídeo agora aparece dentro do modo balcão**, espelhando o sinal da fila (antes o vídeo tocava na seção 2, escondido atrás da tela do balcão). Sem sinal cadastrado, o balcão mostra o aviso no lugar do vídeo.
- Testes ampliados para 62 verificações.

## 5.11.0 — 25/12/2026

Lote de utilidade no atendimento (modo balcão):

- **Modo balcão** em tela cheia (botão na seção 1 e Alt+B): legenda grande do que foi falado, indicação do sinal em vídeo e escuta liga/desliga sem sair da tela.
- **Respostas visuais**: 13 botões grandes (Sim, Não, Não entendi, Pode repetir, Pode escrever, Um momento, Obrigado, Ajuda, Banheiro, Água, Dor, Socorro, Intérprete) que mostram e falam a frase ao toque, sem precisar digitar; campo de digitação continua disponível.
- **Chamar intérprete**: contato da instituição (link de vídeo/WhatsApp ou telefone) configurado uma vez e salvo no aparelho; sem contato, o sistema orienta configurar.
- **Termos pedidos sem vídeo**: contagem local dos termos procurados sem biblioteca, exportável em CSV para orientar o próximo lote de sinais; guarda só termo e contagem, nunca a conversa, com opção de desligar e limpar.
- Testes ampliados para 60 verificações.

## 5.10.0 — 25/12/2026

Lote de qualidade da conversa, a pedido do autor (“Pode melhorar a qualidade?”):

- **Legenda grande** em tela cheia (botão e Alt+L), acompanhando fala provisória e final; Esc fecha.
- **Qualidade da escuta** nomeada (boa/média/baixa) com orientação quando o reconhecimento está fraco.
- **Sugestão de correção**: se a frase reconhecida não tem sinal e uma alternativa do reconhecimento tem, o sistema pergunta “Você quis dizer…?” sem trocar sozinho.
- **Frases rápidas por categoria**: atendimento, saúde, escola e emergência.
- **Soletrar nome/palavra** em letras grandes (apoio visual de leitura, explicitamente não é datilologia).
- **Favoritos ★ e recentes** na biblioteca, persistidos no aparelho.
- **Pré-carregamento do próximo vídeo** da fila e botão de tela cheia do sinalizante.
- **Como usar em 30 segundos** e atalhos de teclado (Alt+M/R/N/L).
- Testes ampliados para 51 verificações — que pegaram e corrigiram um erro de inserção dos novos botões antes da entrega.

## 5.9.0 — 25/12/2026

Melhorias a partir da auditoria da 5.8.0, mantendo a regra central: nenhum gesto fabricado é apresentado como Libras.

### Conversa nos dois sentidos
- Nova seção **Responder por voz**: texto → fala em pt-BR, frases rápidas, velocidade da voz e parar.
- Legenda com tamanho ajustável (A−/A+), persistido no aparelho.
- Confiança do reconhecimento exibida quando o navegador informa.
- Aviso de privacidade do reconhecimento de voz na própria tela.

### Sinal real em destaque
- Vídeo real subiu para a seção 2 (antes ficava depois do laboratório de avatar, fora da primeira tela no celular); avatar virou seção recolhida no fim.
- Repetir sinal, limpar fila, velocidade do vídeo (0,75×/1×/1,25×), Esc para reduzir o sinalizante.
- Fila limitada a 12 sinais para a conversa não atrasar; vídeo que não carrega em 15 s é pulado com aviso, sem travar a fila.
- Antecipação por resultado provisório corrigida por contagem: palavra repetida de verdade não é mais engolida pela deduplicação.

### Busca mais próxima da fala
- Plural/singular e formas faladas comuns encontram o termo cadastrado (ex.: “cachorros”, “obrigada”, “quero”, “preciso”).
- Palavras de ligação (de, a, para, com…) não inflam mais a lista de “sem vídeo”.
- Biblioteca com filtros Todos / Com vídeo / Planejados e cobertura percentual honesta.

### Biblioteca que não se perde
- Cadastro com prévia do vídeo, confirmação ao substituir/excluir e metadados de revisão linguística, variante/região e quem revisou.
- **Backup exportável/importável** da biblioteca local (JSON com vídeos e metadados), com validação.
- Registros locais inválidos são ignorados sem quebrar o carregamento; uso de armazenamento exibido.
- Banco local e animações salvas das versões anteriores são reaproveitados.

### Avatar (laboratório)
- Desfazer pose, limpar sequência, zerar articulações, importar JSON exportado, reprodução uma vez por padrão (repetir é opção), respeito a “reduzir movimento”, validação de nomes e valores.

### Base
- PWA instalável (manifest + ícones + service worker para a casca do app).
- CSP, `referrer` restrito, acessibilidade reforçada (aria-live, foco visível, alvos de toque, rótulos).
- Código formatado e comentado; testes automatizados em `testes/testes.js`.
- Numeração das seções corrigida (havia dois “3 ·”).

## 5.8.0

Versão auditada: escuta/legenda, 1 vídeo real de exemplo, 113 termos planejados, biblioteca local em IndexedDB e laboratório de avatar.
