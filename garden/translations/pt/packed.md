# Uma tabela de horários de trens e um programa de computador

[📚 Guia de leitura](guide.md) · [English](../../integrations/packed.md) · [🌐 15](../README.md)

🟡 [Os três verbetes C, D e E](other.md) · [Oito observações salvas](../../integrations/engine-words.csv)

Como deve terminar a expressão `运行时间`? [Um documento ferroviário](https://tip.railway.gov.tw/tra-tip-web/tip/file/2047d45a-bc59-4ae4-b30a-2e6c99e1811c#page=1) usa `運行時間` para falar de uma viagem prevista na tabela de horários. [Um livro de programação](https://jmj.cmgsh.tp.edu.tw/files/AP325_v1.4.pdf#page=19) usa `執行時間` para indicar quanto tempo um programa leva para ser executado. São exemplos de uso. Eles não valem como votos a favor de um dicionário.

## Mude uma resposta e mantenha todos os resultados

Na parte 14, falta a frase que daria contexto à expressão. Na coluna da direita, testamos a expressão do documento ferroviário no lugar da resposta do OpenCC. Assim, criamos por conta própria um segundo gabarito.

| Verbetes visíveis | OpenCC | Expressão ferroviária na parte 14 |
| --- | ---: | ---: |
| — | 14 | 13 |
| C | 24 | 23 |
| D | 14 | 15 |
| CD | 23 | 24 |
| E | 13 | 13 |
| CE | 23 | 23 |
| DE | 14 | 15 |
| CDE | 23 | 24 |

Leia as duas colunas de cima para baixo. À esquerda, se você deixar só C visível, os 24 resultados batem com o gabarito. À direita, tanto com CD quanto com CDE, os 24 resultados batem com o gabarito. O programa gerou exatamente o mesmo texto para as duas colunas. Só mudamos a pergunta que fizemos sobre esse texto.

Depois, testamos mais dois textos de entrada, `列车在同区间排定之运行时间` e `程式的运行时间`, adaptados dos exemplos acima. Conferimos apenas o final de cada texto. Das oito configurações, quatro deram o mesmo final que o documento ferroviário e duas deram o mesmo final que o livro de programação. Nenhuma configuração produziu os dois finais esperados. Essas duas verificações ficam fora da contagem das 24 partes.

## Qual cópia conferimos?

Seguimos o caminho do [construtor padrão](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/opencc.rs#L109-L116) até o [código que carrega os dados](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/src/dictionary_lib/dictionary_maxlength.rs#L188-L225). Na tabela de expressões de Taiwan que vem com o programa, todas as 1 277 chaves de busca e a primeira opção de conversão de cada uma bateram com o arquivo de texto. [Outro teste](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_dictionay_maxlength_roundtrip.rs#L106-L111) aponta para um arquivo diferente com o mesmo nome. A tabela desse arquivo tem 849 chaves e não contém nenhum dos três verbetes.

❓ Procuramos exemplos sobre trens ou duração nos 11 arquivos Rust que ficam diretamente na pasta [tests](https://github.com/laisuk/opencc-fmmseg/tree/7c1af3cafd3092a27328337191ae475e012b2824/tests). Não encontramos as sequências exatas de caracteres `車運行` e `運行時間` nem em chinês simplificado nem em chinês tradicional. [Dois testes dessa pasta](https://github.com/laisuk/opencc-fmmseg/blob/7c1af3cafd3092a27328337191ae475e012b2824/tests/test_opencc_fmmseg.rs#L63-L79) verificam outras palavras. Podemos confirmar quais verbetes acompanham esta versão do código-fonte. Ainda não sabemos se um leitor específico os usou ou se eles o ajudaram.

Obtivemos as [linhas salvas](../../integrations/engine-words.csv) com o OpenCC `1.1.7+ds1-1ubuntu0.1` no nosso computador. Só alteramos a tabela de expressões de Taiwan em `s2twp`. As partes estão na ordem original e cada Y indica um resultado que bateu com o gabarito. Convertemos o início de cada texto separadamente. As duas últimas colunas guardam o trecho final que vem depois desse início convertido. Os [testes offline](../../integrations/packed.test.ts) leem essas observações. A [comparação opcional](../../integrations/packed.ts) lê quatro arquivos de dados públicos definidos de antemão e verifica as 24 partes com o pequeno programa de comparação que criamos. Nenhum dos dois comandos executa de novo o mecanismo de conversão local ou o programa do outro projeto.

```sh
bun test ./integrations/packed.test.ts
bun integrations/packed.ts --fetch
```
