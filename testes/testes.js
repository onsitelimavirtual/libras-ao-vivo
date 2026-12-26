'use strict';
/* Testes do Libras Ao Vivo 5.13.2 — sem dependências. Rode: node testes/testes.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let passed = 0, failed = 0;
function check(name, condition) {
  if (condition) { passed++; console.log('ok -', name); }
  else { failed++; console.error('FALHOU -', name); }
}

/* ---------- Verificações estáticas ---------- */
check('versão 5.13.2 no título e rodapé', html.includes('Libras Ao Vivo 5.13.2') && html.includes('Versão 5.13.2'));
check('sem innerHTML/eval', !html.includes('innerHTML') && !/\beval\s*\(/.test(html));
check('CSP presente', html.includes('Content-Security-Policy'));
check('aviso de que não substitui intérprete', html.includes('não substitui intérprete'));
check('sinal real antes do laboratório de avatar', html.indexOf('id="h-sinal"') < html.indexOf('Avatar articulado — laboratório'));
check('seção responder por voz presente', html.includes('id="h-responder"'));
check('legenda grande presente', html.includes('id="captionOverlay"') && html.includes('id="captionBig"'));
check('soletrar presente', html.includes('id="spellPlay"') && html.includes('não é datilologia'));
check('frases por categoria presentes', html.includes('id="phraseCategory"') && html.includes('emergencia'));
check('favoritos e recentes presentes', html.includes('data-filter="fav"') && html.includes('id="recentList"'));
check('como usar e atalhos presentes', html.includes('Como usar em 30 segundos') && html.includes('Alt+M'));
check('sinalizante no balcão presente', html.includes('id="counterVideo"') && html.includes('id="counterPlaceholder"'));
check('modo balcão presente', html.includes('id="counterOverlay"') && html.includes('id="counterGrid"'));
check('chamar intérprete presente', html.includes('id="counterInterpreter"') && html.includes('libras-interprete-link'));
check('termos faltantes presentes', html.includes('id="missingList"') && html.includes('libras-faltantes'));
check('contador de acessos presente', html.includes('id="accessCounter"') && html.includes('libras_increment_page_view'));
check('CSP libera só o Supabase do contador', html.includes('connect-src') && html.includes('piagfpnjiwpngbikkkfp.supabase.co'));
check('exemplo em WebM transcodificado', html.includes('480p.vp9.webm') && html.includes('fallbackUrl'));
check('contador espera e tenta de novo', html.includes('contando acessos') && html.includes('20000'));
check('contador explica indisponibilidade', html.includes('contador indisponível agora'));
check('contador sem atalho fora de escopo', !html.includes("$('accessCounter')") && html.includes("getElementById('accessCounter')"));
check('modo simples presente', html.includes('simpleToggle') && html.includes('Mostrar tudo') && html.includes('body.simple .adv'));
check('seções avançadas recolhidas no simples', (html.match(/panel[^"]* adv/g) || []).length >= 3);
check('status sem linguagem de desenvolvedor', !html.includes('publique em HTTPS') && html.includes('Pronto para escutar'));
check('backup da biblioteca presente', html.includes('backupExport') && html.includes('backupImport'));
check('metadados de revisão presentes', html.includes('id="review"') && html.includes('id="variant"') && html.includes('id="validator"'));
const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
check('sem ids duplicados', new Set(ids).size === ids.length);
const referenced = [...html.matchAll(/(?:\$|E)\('([^']+)'\)/g)].map(m => m[1]);
check('todo id usado no JS existe no HTML', referenced.every(id => ids.includes(id)));
const planned = html.match(/const planned = \('([^']+)'\)/)[1].split('|');
check('113 termos planejados', planned.length === 113);
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
check('manifest válido com ícones', manifest.name === 'Libras Ao Vivo' && manifest.icons.length === 2);
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
check('service worker na mesma versão', sw.includes("libras-ao-vivo-v5.13.2"));
for (const f of ['icon-192.png', 'icon-512.png', 'README.md', 'CHANGELOG.md']) {
  check('arquivo presente: ' + f, fs.existsSync(path.join(root, f)));
}
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
check('script inline único', scripts.length === 1);
for (const [i, code] of scripts.entries()) {
  let ok = true;
  try { new vm.Script(code); } catch (e) { ok = false; console.error(e.message); }
  check('sintaxe do script ' + (i + 1), ok);
}

/* ---------- Execução em DOM simulado ---------- */
class El {
  constructor(tag) {
    this.tagName = (tag || 'div').toUpperCase();
    this.children = [];
    this.style = {};
    this.dataset = {};
    this.attributes = {};
    this._classes = new Set();
    this.value = '';
    this.textContent = '';
    this.checked = false;
    this.disabled = false;
    this.files = [];
    this.classList = {
      add: (...c) => c.forEach(x => this._classes.add(x)),
      remove: (...c) => c.forEach(x => this._classes.delete(x)),
      toggle: c => { this._classes.has(c) ? this._classes.delete(c) : this._classes.add(c); },
      contains: c => this._classes.has(c)
    };
  }
  set className(v) { this._classes = new Set(String(v).split(/\s+/).filter(Boolean)); }
  get className() { return [...this._classes].join(' '); }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k]; }
  appendChild(c) { this.children.push(c); return c; }
  append(c) { this.children.push(c); }
  replaceChildren() { this.children = []; }
  remove() {}
  addEventListener() {}
  click() { if (this.onclick) this.onclick(); }
  focus() {}
  scrollIntoView() {}
  pause() {}
  load() {}
  play() { return Promise.resolve(); }
  removeAttribute() {}
}
const elements = new Map();
const defaults = { speed: '1', replyRate: '1', review: 'não revisado', phraseCategory: 'atendimento', ls: '0', rs: '0', le: '0', re: '0', lh: '0', rh: '0' };
function byId(id) {
  if (!elements.has(id)) {
    const el = new El('div');
    el.id = id;
    if (defaults[id] !== undefined) el.value = defaults[id];
    if (id === 'early') el.checked = true;
    if (id === 'transcript') el.textContent = 'Aguardando fala…';
    if (['captionOverlay', 'counterOverlay', 'suggestion', 'previewWrap'].includes(id)) el._classes.add('hidden');
    if (id === 'missingTrack') el.checked = true;
    elements.set(id, el);
  }
  return elements.get(id);
}
const filterBtns = ['all', 'real', 'planned'].map(f => { const b = new El('button'); b.dataset.filter = f; return b; });
const spoken = [];
const store = new Map();
const sandbox = {
  console, setTimeout, clearTimeout, setInterval, clearInterval, Blob, URL, atob, btoa,
  requestAnimationFrame: () => 1, cancelAnimationFrame: () => {},
  document: {
    getElementById: byId,
    createElement: tag => new El(tag),
    querySelectorAll: () => filterBtns,
    addEventListener: () => {},
    body: new El('body')
  },
  navigator: { onLine: true, storage: { estimate: async () => ({ usage: 1024, quota: 1024 * 1024 }) } },
  localStorage: {
    getItem: k => store.has(k) ? store.get(k) : null,
    setItem: (k, v) => store.set(k, String(v))
  },
  MutationObserver: class { observe() {} },
  SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
  speechSynthesis: {
    getVoices: () => [{ lang: 'pt-BR', name: 'Microsoft Francisca' }],
    speak: u => { spoken.push(u.text); if (u.onend) u.onend(); },
    cancel: () => {},
    addEventListener: () => {}
  },
  isSecureContext: true,
  matchMedia: () => ({ matches: false }),
  confirm: () => true,
  addEventListener: () => {}
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
for (const code of scripts) vm.runInContext(code, sandbox);

(async () => {
  await new Promise(r => setTimeout(r, 30));
  const api = sandbox.LibrasAoVivo;
  check('API de teste expõe versão e planejados', api && api.version === '5.13.2' && api.plannedCount === 113);
  const found = api.extract('Os cachorros e a casa');
  check('plural encontra o sinal cadastrado', found.matched.length === 1 && found.matched[0].word === 'cachorro');
  check('palavras de ligação fora dos sem-vídeo', found.missing.includes('casa') && !found.missing.includes('os') && !found.missing.includes('e'));
  check('catálogo lista os 113 termos', byId('catalog').children.length === 113);
  check('cobertura honesta no catálogo', byId('stats').textContent.includes('1 de 113'));

  byId('typed').value = 'cachorro cachorro';
  byId('send').click();
  check('sinal atual é o cachorro', byId('current').textContent === 'CACHORRO');
  check('segunda ocorrência entra na fila', byId('queue').textContent.includes('cachorro'));
  check('cobertura da fala registrada', byId('coverage').textContent.includes('2 vídeo(s)'));
  byId('clearQueue').click();
  check('limpar fila funciona', byId('queue').textContent === 'Fila vazia.');
  byId('replay').click();
  check('repetir sinal recoloca na fila', byId('queue').textContent.includes('cachorro'));
  byId('pause').click();
  check('pausar fila marca aria-pressed', byId('pause').getAttribute('aria-pressed') === 'true');
  byId('pause').click();
  byId('captionPlus').click();
  check('tamanho da legenda aumenta e persiste', byId('transcript').style.fontSize === '30px' && store.get('libras-caption-size') === '30');

  filterBtns[1].click();
  check('filtro com vídeo mostra só o exemplo', byId('catalog').children.length === 1);
  filterBtns[0].click();

  check('frases rápidas criadas', byId('quickPhrases').children.length === 6);
  byId('quickPhrases').children[1].click();
  check('frase rápida preenche a resposta', byId('replyText').value.includes('repetir mais devagar'));
  byId('speak').click();
  check('responder por voz fala o texto', spoken.length === 1 && spoken[0].includes('repetir'));

  byId('backupExport').click();
  await new Promise(r => setTimeout(r, 10));
  check('backup sem vídeos locais avisa', byId('formStatus').textContent.includes('Nenhum vídeo local'));

  byId('poseAdd').click();
  byId('poseAdd').click();
  check('laboratório adiciona poses', byId('poseStatus').textContent.includes('2 pose(s)'));
  byId('poseUndo').click();
  check('desfazer pose funciona', byId('poseStatus').textContent.includes('1 pose(s)'));
  byId('avatarTerm').value = '__proto__';
  byId('poseSave').click();
  check('nome perigoso de animação é recusado', byId('poseStatus').textContent.includes('nome válido'));
  byId('poseClear').click();
  check('limpar poses funciona', byId('poseStatus').textContent.includes('0 pose(s)'));

  check('recentes registram o sinal reproduzido', byId('recentList').children.length >= 1);
  byId('captionBig').click();
  check('legenda grande abre com a fala', !byId('captionOverlay').classList.contains('hidden'));
  byId('captionOverlayClose').click();
  check('legenda grande fecha', byId('captionOverlay').classList.contains('hidden'));
  byId('phraseCategory').value = 'emergencia';
  byId('phraseCategory').onchange();
  check('frases de emergência carregam', byId('quickPhrases').children.length === 5 &&
    byId('quickPhrases').children[0].textContent.includes('ajuda agora'));
  byId('spellText').value = 'Ana';
  byId('spellPlay').click();
  check('soletrar mostra a primeira letra', byId('spellLetter').textContent === 'A');
  byId('spellStop').click();

  check('sinalizante espelhado no balcão', String(byId('counterVideo').src || '').length > 0 &&
    !byId('counterVideo').classList.contains('hidden'));
  byId('counterOpen').click();
  check('modo balcão abre', !byId('counterOverlay').classList.contains('hidden'));
  check('respostas visuais criadas', byId('counterGrid').children.length === 13);
  const spokenBefore = spoken.length;
  byId('counterGrid').children[2].click();
  check('resposta visual fala e mostra a frase',
    spoken.length === spokenBefore + 1 && byId('counterChosen').textContent.includes('Não entendi'));
  byId('counterInterpreter').click();
  check('chamar intérprete sem contato orienta configurar',
    byId('counterChosen').textContent.includes('Configure o contato'));
  byId('counterClose').click();
  check('modo balcão fecha', byId('counterOverlay').classList.contains('hidden'));
  check('termos sem vídeo registrados localmente', byId('missingList').textContent.includes('cachorros') === false &&
    byId('missingList').textContent.length > 0);

  byId('clear').click();
  check('limpar conversa restaura a legenda', byId('transcript').textContent === 'Aguardando fala…');

  console.log(`\n${passed} passaram, ${failed} falharam.`);
  process.exit(failed ? 1 : 0);
})();
