'use client';
import { styled } from 'styled-components';

// background-color: #1F2853;
export const SectionWrapper = styled.section`
width: 100%;
padding: 10rem 0;
background-color: #1F2853;
`;

export const SectionInner = styled.div`
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;

  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;

  @media (max-width: 900px) {
    flex-direction: column;
    text-align: center;
  }
    h1 {
    font-size: 4rem;
    font-weight: 300;
    color: #F7F7F7;
    font-family: 'AIRNT', sans-serif;
  }
`;

export const LeftSide = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  

  p {
    font-size: 1.5rem;
    font-family: 'INTER', sans-serif;
    color: #F0E7D6;
    margin-top: 5rem;
  }
`;

export const RightSide = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  p {
    font-size: 1.5rem;
    font-family: 'INTER', sans-serif;
    color: #F0E7D6;
  }
`;

// 'use client';
// import { styled } from 'styled-components';

// export const Wrapper = styled.section`
//   width: 100%;
//   background-color: #1F2853;
//   display: flex;
//   justify-content: center;
// `;

// export const Inner = styled.div`
//   max-width: 1200px;
//   width: 100%;
//   padding: 15rem 6rem;
// `;

// export const Pill = styled.div`
//   display: flex;
//   padding: 0.375rem 0.75rem;
//   justify-content: center;
//   align-items: center;
//   gap: 0.625rem;
//   border-radius: 6.25rem;
//   border: 0.2px solid #989898;
//   background: rgba(255, 255, 255, 0.15);
//   backdrop-filter: blur(10px);
//   margin-bottom: 1rem;

//   span {
//     color: var(--light-gray);
//     font-size: 1rem;
//     font-weight: 400;
//   }
// `;

// export const HeroTextContainer = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 1.5rem;
//   padding-bottom: 2rem;
  
//   h1 {
//     font-size: 4rem;
//     font-weight: 300;
//     color: #F7F7F7;
//     font-family: 'AIRNT', sans-serif;
//   }

//   p {
//     max-width: 41.75rem;
//     color: #bdbdbd;
//     font-size: 1.5rem;
//     font-weight: 400;
//     margin: 0 auto;
//     color: #F0E7D6;
//     font-family: 'INTER', sans-serif;
//   }

//   @media (max-width: 768px) {
//     gap: 1rem;
//     padding-bottom: 1.5rem;
//     h1 {
//       font-size: 2.5rem;
//       font-weight: 400;
//     }

//     p {
//       font-size: 1rem;
//       line-height: 1.5rem;
//     }
//   }
// `;
