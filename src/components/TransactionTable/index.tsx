import { useState } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import { Container } from './styles';
import FormatNumber from '../helper/number';
import FormatData from '../helper/data';

export const TransactionTable = () => {
  const { transactions } = useTransactions();
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('all');
  const key = (s: string) => s.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const rows = transactions.filter(t =>
    (kind === 'all' || kind === t.type) && key(t.title + ' ' + t.category).includes(key(query))
  );
  const balance = rows.reduce((sum, t) => sum + (t.type === 'deposit' ? t.amount : -t.amount), 0);

  return (
    <Container>
      <h2>Movimentações</h2>
      <div className="filters">
        <input type="search" aria-label="Buscar por título ou categoria" placeholder="Título ou categoria"
          value={query} onChange={e => setQuery(e.target.value)} />
        <select aria-label="Tipo de movimentação" value={kind} onChange={e => setKind(e.target.value)}>
          <option value="all">Todos os tipos</option>
          <option value="deposit">Entradas</option>
          <option value="withdraw">Saídas</option>
        </select>
      </div>
      <p role="status">{rows.length ? `Saldo da seleção · ${FormatNumber(balance)}` : 'Nenhuma movimentação encontrada.'}</p>
      {!!rows.length && <div className="scroll" role="region" aria-label="Extrato filtrado" tabIndex={0}>
        <table aria-label="Movimentações">
          <thead><tr>
            <th scope="col">Título</th><th scope="col">Valor</th>
            <th scope="col">Categoria</th><th scope="col">Data</th>
          </tr></thead>
          <tbody>
            {rows.map(t => (
              <tr key={t.id}>
                <td>{t.title}</td>
                <td className={t.type}>{t.type === 'deposit' ? '+' : '−'} {FormatNumber(t.amount)}</td>
                <td>{t.category}</td>
                <td>{FormatData(new Date(t.createdAt))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>}
    </Container>
  );
};
