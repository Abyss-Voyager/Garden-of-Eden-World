# Doze frutos e um nome que pode se perder

[📚 Guia de leitura](guide.md) · [English](../../research/outcomes/harvest.md) · [🌐 15](../README.md)

↪ [Duas verificações que você pode fazer no papel](desk.md)

**🟡 Exercício teórico** · [繁體中文](../../research/outcomes/十二顆果實.md) · [Leia o prefácio](preface.md) · [Matemática](mathematics.md) · [Economia](economy.md)

🟡 [E se só conhecêssemos o resultado da colheita completa?](evidence.md) Deixe em aberto o resultado das combinações que ainda não foram testadas.

> Daqui a dez anos, ainda poderemos mostrar o que foi consertado. Será que conseguiremos descobrir quem fez o conserto?

## Comece pela água

Neste primeiro exemplo, todos têm cartão. Uma pessoa planta, outra leva água pela tubulação e uma terceira carrega água. É sempre preciso plantar. A pergunta é quanto cada combinação dessas ações poderia produzir. Em cada alternativa, considere os mesmos 12 frutos.

| Água disponível após o plantio | Plantio | Tubulação | Transporte manual |
| --- | ---: | ---: | ---: |
| Só a tubulação funciona | 6 | 6 | 0 |
| Qualquer um dos métodos pode abastecer o pomar inteiro | 8 | 2 | 2 |
| Sem os dois métodos juntos, não se colhe nem um fruto | 4 | 4 | 4 |
| A tubulação dá conta de tudo. Só com a água carregada à mão, é possível colher 6 frutos. | 7 | 4 | 1 |

Testamos as seis ordens possíveis das ações e calculamos quantos frutos cada ação acrescentou, em média. Na última linha, carregar água acrescenta 6 frutos em uma única sequência. Primeiro vem o plantio, depois o transporte manual e por último a tubulação. A média do transporte manual é 1. Este [exercício sobre o valor de Shapley](mathematics.md) pressupõe que as alternativas realmente funcionem. Nem a criação de outra conta nem o aumento dos gastos com computação demonstram que exista outra alternativa viável.

❓ Na segunda linha, quem garante o abastecimento de reserva recebe 2. Juntas, a pessoa que planta e a que instala a tubulação poderiam produzir os 12 frutos. Será que essa dupla também poderia levar toda a colheita para outro lugar? A capacidade de produzir os frutos e o direito de ficar com eles são questões distintas.

## Agora considere dois talhões diferentes

Em um talhão, a chuva e o plantio rendem 4 frutos. Ali, só quem plantou recebe o crédito. No outro, o plantio e a tubulação juntos rendem 8 frutos, divididos em partes iguais. Toda a água transportada à mão se perde pelo caminho. Como os talhões são distintos, podemos somar as colheitas. No total, cabem 8 a quem plantou, 4 a quem instalou a tubulação e 0 a quem carregou água.

| Quais fatos podem ser verificados? | Cotas individuais | Patrimônio comum | Cartão a verificar | Autoria a verificar |
| --- | ---: | ---: | ---: | ---: |
| Contribuições identificadas nos dois talhões e ambos os colaboradores elegíveis | 12 | 0 | 0 | 0 |
| Confirmou-se que quem instalou a tubulação não tem cartão | 8 | 4 | 0 | 0 |
| Sabe-se quem instalou a tubulação, mas a situação do cartão é desconhecida | 8 | 0 | 4 | 0 |
| Só se sabe quem contribuiu no talhão irrigado pela chuva | 4 | 0 | 0 | 8 |

Em todas as linhas, quem plantou no talhão irrigado pela chuva tem cartão verificado. Cada linha soma 12. **Os destinos indicados são propostas.** Se as pessoas já receberam 8 e os 4 destinados ao patrimônio comum ainda estão em trânsito, a cota do patrimônio comum é 4, o recebimento confirmado é 0 e a transferência pendente de confirmação é de 4. Conte cada fruto uma única vez. Compare [três entregas](../../research/outcomes/fruit-receipts.csv). Se os outros 4 forem para quem plantou, o total continuará em 12. Quem plantou receberá 4 a mais e o patrimônio comum receberá 4 a menos. [Siga o caminho do recibo](receipts.md).

## Dez anos depois

| Que registros restam? | O que ainda pode ser demonstrado? |
| --- | --- |
| Um teste com data e uma referência a uma versão específica | O efeito do conserto naquelas condições. Verifique à parte como ele foi usado mais tarde. |
| Apenas o nome da ação e uma declaração de que a pessoa não tinha cartão | Talvez seja possível localizar o trabalho. Só com isso, não se pode identificar a pessoa nem dizer que ela escolheu o anonimato. |
| Alguém reivindica a autoria mais tarde | Registre a reivindicação como tal. Verifique quais evidências independentes existem e o que o colaborador deseja tornar público. |

Quando se confirma que uma pessoa não tem cartão, o Jardim considera a cota dela uma contribuição para o patrimônio comum. Isso só indica o destino da cota. Para concluir que a pessoa quis abrir mão do reconhecimento, são necessárias outras evidências. A falta de uma conta ou a perda de uma carteira deixa questões em aberto. Uma reivindicação posterior não retira automaticamente do patrimônio comum uma cota já destinada a ele.

🟡 Procure manter uma referência pública ao trabalho e ao teste, sem incluir dados pessoais de contato nem recibos privados. Se não for possível determinar a autoria, deixe isso claro. Se a divulgação puder identificar alguém que desejava preservar sua privacidade, não publique o link. Guardar a referência não garante que as evidências continuarão disponíveis.

❓ Como alguém poderia voltar por vontade própria daqui a dez anos, comprovar sua contribuição e ficar fora de uma classificação pública? Seria preciso que alguém guardasse as evidências necessárias? Quem?

[Refaça as contas](../../research/outcomes/harvest.test.ts) · [O que conta como resultado?](outcomes.md)

```sh
bun test ./research/outcomes/harvest.test.ts
```
