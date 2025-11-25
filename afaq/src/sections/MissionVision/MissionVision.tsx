'use client';

import MaskText from '../../components/MaskText';
import { mission, vision } from './constants';
import {
    SectionWrapper,
    SectionInner,
    LeftSide,
    RightSide,
} from './styles';

const MissionVision = () => {
    return (
        <SectionWrapper>
            <SectionInner>

                <LeftSide>
                    <MaskText phrases={["Mission"]} tag="h1" />
                </LeftSide>
                <RightSide>
                    <MaskText phrases={["Vision"]} tag="h1" />
                </RightSide>
            </SectionInner>
            <SectionInner>

                <LeftSide>
                    <MaskText phrases={mission} tag="p" />
                </LeftSide>
                <RightSide>
                    <MaskText phrases={vision} tag="p" />
                </RightSide>
            </SectionInner>
        </SectionWrapper>
    );
};

export default MissionVision;

// import { Wrapper, Inner, HeroTextContainer } from './styles';
// import MaskText from '../../components/MaskText';
// import { mobileParagraphPhrases, mobilePhrases } from './constants';

// export default function Description() {
//     // const isMobile = useIsMobile();
//     return (
//         <Wrapper>
//             <Inner>
//                 <HeroTextContainer>
//                     <>
//                         <MaskText phrases={mobilePhrases} tag="h1" />
//                         <MaskText phrases={mobileParagraphPhrases} tag="p" />
//                     </>
//                 </HeroTextContainer>
//             </Inner>
//         </Wrapper>
//     );
// };