# MAC — Manguezal das Raízes Ancestrais
**Reconstrução em desenvolvimento. Não publicar nem mesclar como versão final.**
A branch main mantém a versão existente. A entrada independente desta reconstrução é `rebuild/index.html`. O motor antigo não é carregado por ela.

## Executar
Na raiz do repositório, na branch feature/mac-manguezal-rebuild:
```sh
python3 -m http.server 8765
```
Abra http://localhost:8765/rebuild/ no navegador.

Controles: A/D, espaço, Shift, J, K, W/S, Q/E/R, M, Tab e Esc. Para subir, use a língua nos pontos de ancoragem, segure W para recolher e solte com espaço para alcançar a passagem superior. Desça pelo buraco de uma passagem aberta. Selecione uma forma descoberta em Tab e capture a essência com K. Os saves desta versão são independentes dos anteriores.

## Implementado
- Motor independente em módulos ES; dados de 36 salas e 41 conexões bidirecionais em 6 regiões.
- Dez moscas, captura pela língua, seleção das formas, habilidades Q/E/R (30 implementações iniciais), energia, recargas, ataque básico, balanço pendular, colisão de plataformas e passagens elementais.
- Quatro inimigos, dois chefes com estados de fase, vitória, checkpoint e armazenamento local.
- Mapa derivado dos dados reais das salas, HUD, menus e bestiário.
- Arte procedural original em resolução baixa, 11 atlases de 12 estados x 8 quadros gerados sob demanda. A arte é um ponto de partida, não spritesheets finais revisados. Efeitos sonoros sintetizados básicos.

## Verificação
```sh
node --test rebuild/tests/engine.test.mjs
```
A lógica da suíte foi executada diretamente em JavaScript antes do commit: grafo, movimento horizontal, checkpoint, captura de Brisa, bloqueio de forma base, serialização, queda vertical e retorno, ativação de 30 habilidades em estados isolados, fases/derrota de ambos os chefes com vida e posição preparadas para teste. Não constitui campanha integral.

Teste de navegador separado: instale Playwright e Chromium, inicie o servidor acima e execute `node rebuild/tests/browser.mjs`. Não confundir teste de navegador com aprovação de qualidade artística ou de gameplay.

## Bloqueadores de lançamento
- Produzir PNGs/spritesheets e tilesets persistentes, animações realmente exclusivas para cada ataque e forma, design de moscas mais distinto, efeitos e chefes finalizados; inspeção visual de todos os quadros.
- Melhorar a geometria do mundo: o grafo atual usa disposição serpentina e atalhos contíguos, não replica todas as conexões do documento; as salas ainda usam plataformas básicas, sem toda a variedade artesanal, água nadável, perigos e interações ambientais únicas exigidas.
- As passivas de defesa, velocidade, gravidade e alguns efeitos estão implementadas; outras ainda precisam de comportamento ambiental específico. Ataques normais compartilham parte da lógica; IA e fases precisam de padrões distintos adicionais.
- Trilha sonora, áudio final, controles remapeáveis e gamepad, mapa com zoom e marcadores, animações de transformação e narrativa final.
- Teste integral de campanha sem preparar estado, validação visual em navegador, balanceamento, FPS e acessibilidade em hardware fraco.
- Somente substituir a entrada pública depois de concluir e validar os itens acima.
