import React from 'react';
import { styled } from 'styled-components';
import { Wrapper, Inner, Pill, HeroTextContainer } from './styles';
import MaskText from '../../components/MaskText';
import { mobileParagraphPhrases, mobilePhrases } from './constants';

export default function HeroSection() {
    // const isMobile = useIsMobile();
    return (
        <Wrapper style={{ backgroundColor: "#1F2853", width: '100%' }}>
            <Inner>
                <HeroTextContainer>
                    <>
                        <MaskText phrases={mobilePhrases} tag="h1" />
                        <MaskText phrases={mobileParagraphPhrases} tag="p" />
                    </>
                </HeroTextContainer>
            </Inner>
        </Wrapper>
    );
};