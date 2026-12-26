# Libras Ao Vivo 5.10.0

Aplicação web de apoio à comunicação: legenda ao vivo pelo reconhecimento de voz do navegador, reprodução de vídeos reais de sinais cadastrados, resposta por voz sintetizada e um laboratório de avatar SVG articulado.

## Atenção linguística

O avatar SVG demonstra movimentos de braços/mãos e **não contém sinais validados de Libras**. Nenhuma sequência salva no editor constitui tradução automática. Um sinal só aparece quando há vídeo cadastrado, e vídeo isolado de palavra **não equivale a interpretação contextual**. Para sinais autênticos, utilize vídeos autorizados, com validação de pessoas surdas fluentes e intérpretes, registrando autoria/licença, revisão e variante/região.

Hoje a biblioteca traz 1 exemplo externo de referência (“cachorro”, Wikimedia Commons, CC BY-SA 3.0) e 113 termos planejados sem vídeo. Cobertura real depende de construir a biblioteca validada.

## Uso

Publique a pasta em HTTPS (necessário para microfone e instalação como app) e abra `index.html`.

1. **Escuta e legendas** — inicie a escuta ou digite para testar. A legenda mostra o que foi reconhecido, com qualidade da escuta e modo **legenda grande** em tela cheia; confira antes de confiar. Se o reconhecimento errar e uma alternativa tiver sinal cadastrado, o sistema sugere a frase — sem trocar sozinho.
2. **Sinalização real em vídeo** — reproduz, em fila, os vídeos dos termos encontrados. Dá para ampliar, tela cheia, repetir, pular, pausar, limpar a fila e ajustar a velocidade. O próximo vídeo da fila é pré-carregado.
3. **Biblioteca de sinais** — busca, filtros (todos / com vídeo / planejados / favoritos ★) e sinais recentes.
4. **Responder por voz** — escreva ou toque numa frase rápida (atendimento, saúde, escola, emergência) e o aparelho fala em português. Inclui **soletrar** nome/palavra em letras grandes (apoio visual, não é datilologia).
5. **Ampliar biblioteca** — cadastre vídeos MP4/WebM/OGV de até 40 MB com autoria/licença obrigatórias, revisão linguística e variante. Os vídeos ficam no IndexedDB deste navegador; **exporte o backup** para não perdê-los.
6. **Avatar articulado** — laboratório recolhido, apenas demonstrativo.

## Privacidade e direitos

- Reconhecimento de voz e voz sintetizada são do navegador/aparelho e podem enviar áudio/texto ao provedor da voz. Peça autorização de quem for transcrito.
- Histórico da conversa fica só na sessão; exportação é manual.
- Vídeos locais não sobem para servidor próprio. O backup JSON contém os vídeos: guarde junto das autorizações.
- Verifique licenças de mídia e consentimento dos participantes antes de uso público ou comercial.

## Testes

```bash
node testes/testes.js
```

## Limites conhecidos

- Sem biblioteca validada ampla, a cobertura de sinais é mínima.
- Reconhecimento de voz varia por navegador, rede, sotaque e ruído; nem todo navegador oferece a API.
- Busca por palavra/expressão não faz gramática de Libras, não resolve homonímia nem contexto.
- Instalação/offline cobre a casca do app; vídeo externo e serviços de voz podem exigir rede.

© 2026 Nailson Rodrigues de Lima. Protótipo de apoio à acessibilidade, não substitui intérprete de Libras.
