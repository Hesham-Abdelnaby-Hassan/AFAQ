'use client';

import {
  Wrapper,
  Inner,
  LogoContainer,
  Nav,
  CallToActions,
  BurgerMenu,
} from './styles';
import logo from '../../assets/monitoring-svgrepo-com.svg';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { links } from './constants';
import AnimatedLink from '../../components/AnimatedLink';
// import { links, menu } from './constants';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <Wrapper>
      <Inner>
        <LogoContainer>
          {/* <img src={logo} alt="AFAQ Logo" width={40} height={40} color='#F7F7F7' style={{ color: "#F7F7F7" }} /> */}
          <BurgerMenu onClick={() => setIsOpen(!isOpen)}>
            <motion.div
              // variants={menu}
              animate={isOpen ? 'open' : 'closed'}
              initial="closed"
            ></motion.div>
            {/* <Image src={ic_bars} alt="bars" /> */}
          </BurgerMenu>
        </LogoContainer>
        <Nav className={isOpen ? 'active' : ''}>
          {links.map((link, i) => (
            <AnimatedLink key={i} title={link.linkTo} />
          ))}
        </Nav>
        <CallToActions className={isOpen ? 'active' : ''}>
          {/* <AnimatedLink title="Login" />
          <GetStartedButton padding="0.5rem 0.75rem" /> */}
        </CallToActions>
      </Inner>
    </Wrapper>
  );
};

export default Header;
