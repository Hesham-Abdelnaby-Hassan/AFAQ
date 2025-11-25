'use client';
import { styled } from 'styled-components';

export const Wrapper = styled.section`
  width: 100%;
  position: relative;
  display: flex;
  justify-content: center;

  /* Background Image */
  background-image: url('src/assets/5917.jpg_wh1200.jpg'); 
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  /* Dark Layer (#1F2853) using pseudo-element */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-color: #1F2853;
    opacity: 0.85; /* Change intensity here */
    pointer-events: none;
  }
`;

export const Inner = styled.div`
  position: relative;
  z-index: 2;

  max-width: 1200px;
  width: 100%;
  padding: 15rem 6rem;
`;

export const Pill = styled.div`
  display: flex;
  padding: 0.375rem 0.75rem;
  justify-content: center;
  align-items: center;
  gap: 0.625rem;
  border-radius: 6.25rem;
  border: 0.2px solid #989898;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  margin-bottom: 1rem;

  span {
    color: var(--light-gray);
    font-size: 1rem;
    font-weight: 400;
  }
`;

export const HeroTextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-bottom: 2rem;
  
  h1 {
    font-size: 4rem;
    font-weight: 300;
    color: #F7F7F7;
    font-family: 'AIRNT', sans-serif;
  }

  p {
    max-width: 41.75rem;
    font-size: 1.5rem;
    font-weight: 400;
    margin: 0 auto;
    color: #F0E7D6;
    font-family: 'INTER', sans-serif;
  }

  @media (max-width: 768px) {
    gap: 1rem;
    padding-bottom: 1.5rem;
    h1 {
      font-size: 2.5rem;
      font-weight: 400;
    }

    p {
      font-size: 1rem;
      line-height: 1.5rem;
    }
  }
`;
