# Uivo

Jogo de terror em primeira pessoa, feito para o navegador com three.js.

Seu carro morreu no meio da serra, à noite, e alguma coisa está caçando você na mata. Faça o carro voltar a andar e fuja. O que você precisar, vai ter que procurar nas construções abandonadas em volta.

Não dá para enfrentar a fera de igual para igual. Para sobreviver você vai precisar se esconder, distrair e prestar atenção no som. **Use fones de ouvido.**

## Como jogar

O jogo não precisa de instalação nem de build: é só HTML, CSS e JavaScript. Ele precisa ser aberto por um servidor local, porque os móveis 3D são carregados de um arquivo à parte. Aberto direto do disco, ele roda, mas sem os móveis.

Na pasta do projeto, rode um destes comandos:

```bash
python -m http.server 8000
# ou
npx serve .
```

Depois abra `http://localhost:8000` (ou o endereço que o `serve` mostrar).

Também é preciso internet, porque o three.js vem de um CDN.

## Controles

| Tecla | Ação |
|---|---|
| W A S D | andar |
| Mouse | olhar |
| Shift | correr |
| C | agachar |
| Espaço | pular; escondido, prender a respiração |
| E | pegar, abrir portas e janelas, entrar no esconderijo (algumas ações pedem que você segure) |
| F | lanterna |
| R | trocar a pilha da lanterna |
| Rodinha / 1–3 | trocar o item na mão |
| Clique | usar o item na mão |
| G | jogar pedra |
| H | usar curativo |
| Q | largar item |
| Tab / I | mochila |
| M | mapa |
| [ ] | brilho |
| Esc | pausar |

O menu tem um "Como jogar" com mais detalhes. Em **Ajustes** há brilho, contraste e um modo de teste sem o lobisomem.

## Estrutura do código

Não há módulos nem bundler. Cada arquivo em `js/` é um `<script>` comum, carregado em ordem pelo `index.html`, e a ordem importa: um arquivo usa o que os anteriores definiram.

| Pasta | O que tem |
|---|---|
| `js/core` | renderizador, céu, luzes, texturas, utilitários |
| `js/world` | terreno, estrada, carro, floresta, riacho, cenário |
| `js/buildings` | construções, portas, janelas, móveis, barricadas |
| `js/items` | itens, recipientes, onde cada coisa aparece |
| `js/player` | movimento, interação, inventário |
| `js/werewolf` | modelo, postura, ronda e busca do lobisomem |
| `js/game` | laço do jogo, sustos, morte, reinício, fuga |
| `js/systems` | colisão, navegação (A*), corte por distância, sombras |
| `js/ui` | HUD, mapa, menus, avisos |
| `js/audio` | sons e ambiente |
| `css` | estilos da interface |
| `assets` | móveis 3D (`models.json`) e sons (`sfx`) |

O lobisomem, as construções, as texturas e a maior parte dos sons são gerados pelo próprio código.

## Créditos

**Móveis 3D**
- [Furniture Kit](https://kenney.nl/assets/furniture-kit) — Kenney (CC0)

**Sons (Freesound)**
- [Dog Bark 9](https://freesound.org/people/alexzavesa/sounds/853723/) — AleXZavesa (CC BY 4.0)
- [Footsteps on wooden floor](https://freesound.org/people/El-bee/sounds/318888/) — Arto Koivisto (CC BY 4.0)
- [creature_or_zombie_footstep_03](https://freesound.org/people/artninja/sounds/878575/) — Artninja (CC BY 4.0)
- [Monster Breathing](https://freesound.org/people/DCSFX/sounds/366137/) — DCSFX (CC BY-NC 3.0)
- [Hold Breath](https://freesound.org/people/theshaggyfreak/sounds/316949/) — theshaggyfreak (CC BY-NC 4.0)
- [Ignition Failure and Cricket Noise](https://freesound.org/people/qubodup/sounds/819556/) — qubodup (CC0)
- [Car Engine interior](https://freesound.org/people/nachtmahrTV/sounds/556692/) — NachtmahrTV (CC0)
- [funnel filling jerry-can](https://freesound.org/people/gecop/sounds/522118/) — gecop (CC0)
- [dorm door opening](https://freesound.org/people/pagancow/sounds/15419/) — pagancow (CC0)
- [Layered Gunshot 9](https://freesound.org/people/Xenonn/sounds/128301/) — Xenonn (CC0)
- [WOODBrk Branch, Snaps, Crackles](https://freesound.org/people/designerschoice/sounds/811529/) — Nicholas Judy (CC BY 4.0)
- [Dog Sniffing](https://freesound.org/people/esperri/sounds/118965/) — esperri (CC0)

Dois desses sons são CC BY-NC, que proíbe uso comercial. Para vender ou monetizar o jogo, eles precisam ser trocados.
