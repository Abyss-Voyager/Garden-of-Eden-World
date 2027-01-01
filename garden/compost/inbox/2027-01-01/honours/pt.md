# 🌳 Um cartão por pessoa, um carimbo do tempo por anel

[🌐 15](README.md#languages) · [English](README.md) · [繁體中文](zh-Hant.md) · [🌱](../../../README.md)

🟡 Rascunho para debate. Nenhum cartão emitido, registro na blockchain ou pagamento realizado. Como num álbum de formatura, cada pessoa pode encontrar sua página anos depois.

![100 contribuições reconhecidas, um livro assinado e um carimbo do tempo](stamp.png)

👣 Quem segura o cetro define o ciclo. As evidências ficam no GitHub. No fechamento, o algoritmo compara os resultados, os jardineiros procuram omissões e quem segura o cetro explica as escolhas e assina o livro.

🕰️ Envia-se apenas a impressão digital do livro assinado. Com o serviço compartilhado gratuito do [OpenTimestamps](https://opentimestamps.org/), o jardim paga 0 em taxas de transação. Após a confirmação no Bitcoin, a equipe verifica e guarda a prova .ots completa com o original assinado.

🌳 Registrar cada entrada separadamente exigiria 100 transações. Para um contrato verificar entradas individuais, o primeiro passo seria testar numa rede de testes. Registrar a raiz de uma árvore de [Merkle](https://github.com/ethereum-attestation-service/eas-docs-site/blob/main/docs/developer-tools/verify-timestamp.md) exige 1 transação por anel. Cada pessoa guarda sua entrada e o caminho de prova. A verificação pode custar à parte.

🪪 O mesmo cartão vinculado à conta (SBT) permite consultar vários anéis. Bloquear transferências não garante um cartão por pessoa. Usamos identificadores fictícios e mantemos dados pessoais e chaves privadas fora do Git e da blockchain pública.

🍎 O reconhecimento não aciona pagamentos. A divisão só entra em pauta ao fim do ciclo, após confirmar impacto social, produtividade suficiente e ganhos reais.

**[A1 · A2 · A3](../contribution-ledger/pr-ledger.md#actions) · A1 descobriu o vazamento, A2 consertou a válvula e A3 verificou o resultado. Se A1 ficou de fora do livro, o carimbo ainda pode ser válido?**

<details>
<summary>🔍 Ver resposta</summary>

Sim. O carimbo comprova que aquela versão já existia. Ele não garante que a lista esteja completa ou que a escolha tenha sido justa. Se a omissão for confirmada, a proposta é incluir A1 no anel seguinte com um link para o relato inicial e preservar o original. Repetir o mesmo relatório 100 vezes continua dando um único resultado.

Se A1 constava no livro e a linha foi removida depois da emissão do carimbo, o arquivo alterado não passa na verificação com o carimbo original.

</details>

[💬 Reconhecimento · Um carimbo do tempo por anel](https://github.com/Abyss-Voyager/Garden-of-Eden-World/issues) · [📖 English](README.md#proof) · [📖 繁體中文](zh-Hant.md#proof)
