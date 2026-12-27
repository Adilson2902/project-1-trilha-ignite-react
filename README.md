# Painel de transações

**React · TypeScript · Mirage JS**

Projeto de estudo do Ignite. O painel conecta um formulário em modal, um resumo e a tabela de transações por meio de um hook compartilhado.

## Por onde começar

- [src/components/hooks/useTransactions.tsx](./src/components/hooks/useTransactions.tsx)
- [src/components/NewTransactionModal/index.tsx](./src/components/NewTransactionModal/index.tsx)
- [src/components/Summary/index.tsx](./src/components/Summary/index.tsx)
- [src/components/TransactionTable/index.tsx](./src/components/TransactionTable/index.tsx)

## Execução local

```bash
npm install
npm start
```

## Como conferir

No ambiente simulado, registre uma entrada de 100 e uma saída de 30. Confira a variação de 70 no saldo e os dois registros na tabela. O Mirage JS permite estudar a interface sem um banco externo.
