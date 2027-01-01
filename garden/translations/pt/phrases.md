# O trem que rodava como um programa

[📚 Guia de leitura](guide.md) · [English](../../integrations/word-check.md) · [🌐 15](../README.md)

↪ [Duas correções, um trem](two.md)

**🟡 Experimente uma mudança** · [繁體中文](../../integrations/火車和程式.md) · [Como contribuir](CONTRIBUTING.md)

> Ao traduzir “o trem circula”, uma ferramenta usa o verbo que significa “executar uma instrução”. Corrija a expressão sobre o trem. Será que ainda podemos executar um programa?

A [correção pública do OpenCC](https://github.com/BYVoid/OpenCC/commit/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde) altera uma tabela de expressões usada na conversão entre variantes do chinês. Nesse sentido da conversão, uma única entrada nova faz com que a expressão sobre o trem seja tratada como um todo. Experimente a primeira linha e tente prever o que acontece com a última.

| Entrada | Antes | Com a nova entrada |
| --- | --- | --- |
| 列车运行 · um trem em circulação | 列車執行 | 列車運行 |
| 列车运行图 · um diagrama de circulação de trens | 列車執行圖 | 列車運行圖 |
| 列车执行任务 · um trem que executa uma tarefa | 列車執行任務 | 列車執行任務 |
| 运行程序 · executar um programa | 執行程式 | 執行程式 |

**O que mudou?** Consulte o [dicionário anterior](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/data/dictionary/TWPhrases.txt#L786-L787) e depois a [nova entrada](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/data/dictionary/TWPhrases.txt#L134). A tabela anterior permitia reconhecer uma sequência menor dentro da expressão sobre o trem. Com a nova entrada, prevalece a expressão mais longa. Uma substituição indiscriminada também alteraria a terceira linha.

## Um teste, treze partes

Nas três execuções, usamos [os mesmos dados de entrada e o mesmo texto esperado](https://github.com/BYVoid/OpenCC/blob/e1bec19c8fbde8e7b0dba4b985366a8a49e6acde/test/testcases/testcases.json#L2196-L2202). Compare as treze partes separadas por espaços.

| Qual tabela? | Partes que conferem | Linha inteira |
| --- | ---: | --- |
| Versão anterior | 11 de 13 | Reprovada |
| Versão corrigida | 13 de 13 | Aprovada |
| A mesma versão corrigida, com a nova entrada desativada na memória | 11 de 13 | Reprovada |

As duas primeiras partes mudaram. Em uma instalação local, o OpenCC 1.1.7 seguiu as etapas habituais de conversão, com a tabela de expressões de Taiwan fornecida em formato de texto. O padrão de resultados foi o mesmo tanto para a linha inteira quanto para as partes. O [leitor simplificado](../../integrations/word-check.ts) verifica apenas esse vocabulário nesse sentido da conversão. Para esta amostra, ele converte dez caracteres e escolhe a expressão mais longa que corresponde ao texto, usando o primeiro valor da lista.

O teste verifica o efeito de uma entrada específica em uma única situação. A mudança no dicionário usado no sentido inverso, outras expressões e versões, a adoção efetiva da correção e o valor de uma recompensa são questões à parte. As treze partes de um teste não equivalem a treze realizações distintas.

<details>
<summary>Execute o leitor simplificado</summary>

Na raiz do projeto, execute os comandos a seguir com o Bun. Não é preciso instalar pacotes adicionais. Os dois primeiros comandos funcionam sem conexão com a internet.

```sh
bun run integrations/word-check.ts
bun test ./integrations/word-check.test.ts
```

O comando opcional a seguir lê apenas as duas versões pertinentes da tabela pública e um arquivo de teste. Antes de ler os dados, confere os códigos de verificação dos arquivos. Nenhum código baixado é executado. A verificação é interrompida se faltar um arquivo, se os dados tiverem mudado ou se o resultado for inesperado.

```sh
bun run integrations/word-check.ts --fetch
```

</details>

❓ Você consegue dar um exemplo de frase no seu idioma em que uma palavra soa natural quando se fala de uma máquina, mas estranha quando se fala de um trem? Guarde um exemplo que deva mudar e outro que precise continuar igual.

## Quem definiu a resposta esperada?

A [issue #1313](https://github.com/BYVoid/OpenCC/issues/1313) foi aberta em 2026-06-14. O texto atual questiona a conversão de `列車運行` em `列車執行`. A atualização registrada em 2026-11-12 é anterior à [correção proposta](https://github.com/BYVoid/OpenCC/pull/1550) em 2026-12-18. As duas contas de usuário são diferentes. Isso não permite determinar quem as controlava nem em que dia essa frase foi escrita. A [Taiwan Railways, em março de 2024, item 3604](https://tip.railway.gov.tw/tra-tip-web/tip/file/bea9bea6-4196-4fda-b04f-60012c32a06f#page=34), também usa a expressão. Isso documenta seu uso em um contexto específico.

| O que já estava registrado? | Antes | Depois |
| --- | ---: | ---: |
| [As dez partes originais](https://github.com/BYVoid/OpenCC/blob/d2d21fda6606efb7b39bcc0225a8d2e567836651/test/testcases/testcases.json#L2196-L2202) | 10/10 | 10/10 |
| Primeira parte nova, com a expressão sobre o trem já questionada anteriormente | 0/1 | 1/1 |
| Duas outras partes novas incluídas com a correção | 1/2 | 2/2 |

O teste antigo não abrangia o caso do trem. O relato apontou o problema, mas foi a correção que trouxe os três novos exemplos de teste, cada um com o texto exato de entrada e a resposta esperada. Voltar a contar a versão antiga com a entrada desativada é repetir a comparação. Um teste e sua resposta esperada podem coincidir mesmo que ambos estejam errados. [Compare os dois arquivos de teste](../../integrations/key-history.ts) com `bun run integrations/key-history.ts --fetch`. A ferramenta verifica as duas tabelas e os dois arquivos de teste como dados.
