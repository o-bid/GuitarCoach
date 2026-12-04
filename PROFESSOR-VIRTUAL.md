# Professor virtual — Guitar Coach

## Funcionalidades
- Reconhecimento monofônico de altura de notas pelo microfone usando Web Audio API e autocorrelação.
- Exercício de identificação de notas com alvo, frequência e desvio em cents.
- Metrônomo com andamento ajustável e contagem visual em 4 tempos.
- Pontuação, precisão, melhor resultado e nível persistidos no navegador.
- Recomendações de progressão conforme o desempenho.
- Registro da sessão no histórico de prática.

## Como usar
1. Execute `npm install` e `npm run dev`.
2. Abra `/#/professor` ou use o atalho na área Prática.
3. Autorize o microfone. O navegador exige HTTPS ou localhost.
4. Toque uma nota por vez, com pouco ruído de fundo.
5. Finalize a sessão para registrar o treino.

## Limitações
- Reconhecimento monofônico: não identifica acordes completos.
- Precisão depende do microfone, ruído, ganho e acústica.
- O treino de ritmo fornece metrônomo e autoavaliação manual; não mede automaticamente o instante dos ataques.
- A progressão de nível é uma regra local simples, não um modelo de IA treinado.
- O áudio é processado no dispositivo e não é transmitido.
