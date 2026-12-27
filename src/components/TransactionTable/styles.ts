import styled from 'styled-components';

export const Container = styled.div`
  margin-top: 2.5rem;
  color: var(--text-title);
  .filters { display: flex; gap: .75rem; flex-wrap: wrap; margin: 1rem 0; }
  input, select { border: 1px solid #b7b6c8; border-radius: 8px; padding: .8rem 1rem; font: inherit; min-width: 0; color: inherit; background: white; }
  input { flex: 1 1 16rem; }
  .scroll { overflow-x: auto; margin-top: .6rem; }
  .scroll:focus-visible { outline: 3px solid var(--blue); }
  table td:nth-child(2), table td:last-child { white-space: nowrap; }
  @media(max-width: 720px) { && table th, && table td { padding: .8rem; } }

  table {
      width: 100%;
      border-spacing: 0 0.5rem;


      th {
          color: #555e78;
          font-weight: 400;
          padding: 1rem 2rem;
          text-align: left;
          line-height: 1.5rem;
      }

      td {
          padding: 1rem 2rem;
          border: 0;
          background: var(--shape);
          color: #555e78;
          border-radius: 0.25rem;

         &:first-child{
             color: var(--text-title);
         }

         &.deposit{
             color: #057357;
         }

         &.withdraw{
             color: #ae193b;
         }
      }

  }
`;
