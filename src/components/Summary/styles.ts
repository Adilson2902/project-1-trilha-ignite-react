import styled from "styled-components";

export const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-top: -10rem;
  strong { overflow-wrap: anywhere; }
  @media(max-width: 820px) {
    grid-template-columns: minmax(0, 1fr);
    gap: .6rem;
    && div { padding: 1rem; }
    && div strong { margin-top: .25rem; font-size: 1.6rem; line-height: 1.4; }
  }

  div {
    background: var(--shape);
    padding: 1.5rem 2rem;
    border-radius: 0.25rem;
    color: var(--text-title);


    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    strong {
        display: block;
        margin-top: 1rem;
        font-size: 2rem;
        font-weight: 500;
        line-height: 3rem;
    }

    &.hightlist-background{
        background: #087655;
        color: #fff;
    }

  }

 


`;
