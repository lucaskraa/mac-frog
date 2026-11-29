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
- Motor independente em módulos ES; dados de 42 salas e 50 conexões bidirecionais em 6 regiões.
- Dez moscas, captura pela língua, seleção das formas, habilidades Q/E/R (30 implementações iniciais), energia, recargas, ataque básico, balanço pendular, colisão de plataformas e passagens elementais.
- Quatro inimigos, dois chefes com estados de fase, vitória, checkpoint e armazenamento local.
- Mapa derivado dos dados reais das salas, HUD, menus e bestiário.
- Arte procedural original em resolução baixa, 11 atlases de 18 estados x 12 quadros gerados sob demanda. A arte é um ponto de partida, não spritesheets finais revisados. Efeitos sonoros sintetizados básicos.

## Verificação
```sh
node --test rebuild/tests/engine.test.mjs
```
A lógica da suíte foi executada diretamente em JavaScript antes do commit: grafo, movimento horizontal, checkpoint, captura de Brisa, bloqueio de forma base, serialização, queda vertical e retorno, ativação de 30 habilidades em estados isolados, fases/derrota de ambos os chefes com vida e posição preparadas para teste. Não constitui campanha integral.

Teste de navegador separado: instale Playwright e Chromium, inicie o servidor acima e execute `node rebuild/tests/browser.mjs`. Não confundir teste de navegador com aprovação de qualidade artística ou de gameplay.

## Bloqueadores de lançamento
- Produzir PNGs/spritesheets e tilesets persistentes, animações realmente exclusivas para cada ataque e forma, design de moscas mais distinto, efeitos e chefes finalizados; inspeção visual de todos os quadros.
- Melhorar a geometria do mundo: o grafo central ainda usa disposição serpentina, agora com seis ramificações externas e atalhos contíguos, não replica todas as conexões do documento; as salas ainda usam plataformas básicas, sem toda a variedade artesanal, água nadável, perigos e interações ambientais únicas exigidas.
- As passivas de defesa, velocidade, gravidade e alguns efeitos estão implementadas; outras ainda precisam de comportamento ambiental específico. Ataques normais compartilham parte da lógica; IA e fases precisam de padrões distintos adicionais.
- Trilha sonora, áudio final, controles remapeáveis e gamepad, mapa com marcadores personalizados, animações de transformação e narrativa final.
- Teste integral de campanha sem preparar estado, validação visual em navegador, balanceamento, FPS e acessibilidade em hardware fraco.
- Somente substituir a entrada pública depois de concluir e validar os itens acima.

## Atualização — exploração e arte
- Seis salas opcionais conectadas fisicamente, nove novas conexões, depressões de terreno e escadas de plataformas para as saídas superiores.
- Dez ninhos com moscas mais baixas, alcance maior e auto-mira; HUD mostra o objetivo alcançável e o mapa destaca a rota dourada. Orientação opcional nas configurações. Zoom de 1x a 3x.
- 18 estados x 12 quadros por forma (2.376 células geradas), incluindo segundo soco, chute aéreo, balanço, engolir, transformação e aterrissagem. Moscas têm diferenças de asas e anatomia, cenários têm assinaturas por ambiente e texturas mais elaboradas.
- O teste determinístico verificou 42 salas, 50 conexões, captura das dez moscas a partir de posições no chão, auto-mira e subida por saltos em B01. A renderização foi exercitada com Canvas simulado, sem inspeção visual real. A campanha integral ainda não foi aprovada.
- O teste de Chromium agora captura a primeira mosca via teclado e exporta 11 atlases PNG, 42 cenários PNG e o manifesto de células para o artefato do GitHub Actions. O resultado da execução do CI ainda não foi confirmado. Os PNGs não foram gravados no repositório nesta etapa; a arte é gerada em runtime.

## Atualização — sprites originais de MAC
- Três PNGs compactos com transparência incorporados em módulos locais: 11 formas (40×40 por célula), 10 moscas (24×24 por célula) e 16 poses desenhadas de MAC (32×32 por célula).
- A forma base utiliza poses desenhadas distintas de corrida, salto, queda, soco, chute, esquiva e língua. As outras dez formas usam seus próprios desenhos com animação híbrida por partes e efeitos elementais; ainda não possuem sequências de desenhos independentes para cada habilidade.
- O carregamento dos três recursos é obrigatório antes de iniciar o jogo. O motor gera atlases em runtime de 18 estados × 12 quadros para cada forma usando os PNGs novos. As moscas têm sprites próprios e os menus exibem retratos das formas desbloqueadas.
- CRC dos três PNGs verificado antes do envio; renderização de 2.376 quadros de MAC e 120 amostras de moscas exercitada em Canvas simulado. A lógica original de mapa, combate e captura passou novamente nos testes isolados. A inspeção do navegador real e o acabamento das animações elementais continuam pendentes.

## Publicação — arte natural e reinício
- A entrada principal passa a carregar o motor de reconstrução. O carregador anterior está preservado em legacy-v10.html e na branch de segurança. O save antigo é independente; não é convertido automaticamente.
- PNGs reais locais: assets/mac-natural-base.png (16 poses, 36×36), assets/mac-natural-forms.png (11 células, 36×36) e assets/mac-natural-flies.png (10 células, 20×20). A base tem anatomia mais próxima de anfíbios reais. As formas mantêm animação híbrida, não desenhos separados para cada ataque.
- T abre o menu de reinício: sala, abrigo ou novo jogo com confirmação. Sala e abrigo preservam descobertas; novo jogo substitui apenas o save desta reconstrução.
- Verificação de lógica de reinício executada; a suíte de navegador também foi adaptada à página principal. A inspeção visual real e a publicação do GitHub Pages ainda precisam ser verificadas.
