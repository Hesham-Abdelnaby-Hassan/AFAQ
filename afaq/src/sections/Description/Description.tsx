'use client';

import MaskText from '../../components/MaskText';
import RevealCover from '../../components/RevealCover';
import { description } from './constants';
import {
    SectionWrapper,
    SectionInner,
    LeftSide,
    RightSide,
    BannerCtn,
    Div,
} from './styles';

export const imageVariants: any = {
    hidden: {
        scale: 1.6,
    },
    visible: {
        scale: 1,
        transition: {
            duration: 1.4,
            ease: [0.6, 0.05, -0.01, 0.9],
            delay: 0.2,
        },
    },
};

const Description = () => {
    return (
        <SectionWrapper>
            <SectionInner>

                <RightSide>
                    <img src="src/assets/Logo_prim_2_1.svg" alt="hero-image" />
                </RightSide>
                <LeftSide>
                    <MaskText phrases={description} tag="p" />
                </LeftSide>
            </SectionInner>
        </SectionWrapper>
    );
};

export default Description;