import { NavLink } from 'react-router';

import { CTAButton } from '@components/Button';
import SocialProofSection from '@homePage/sections/SocialProofSection';
import BenefitSection from '@homePage/sections/BenefitSection';
import Chip from '@components/Chip';

const HeroSection = () => {
    return (
        <section className="container relative py-24 flex items-center justify-between after:absolute after:top-0 after:-right-2 after:w-80 after:h-full after:bg-gradient-to-l after:from-background after:to-background/0 after:z-10">
            <div className='max-w-3xl flex flex-col items-center justify-center gap-4'>
                <Chip className="text-foreground/80 px-3 py-1.5 text-sm tracking-[0.15rem]">V 1.0.0</Chip>
                <h1 className="font-title text-hero-heading/18">Reavel Post - The <span className="relative text-accent-lighter">
                    Effortless Way
                </span> to Publish Your Ideas.</h1>
                <p className="max-w-3xl text-muted text-lg/8 box-content place-self-start">Got something to say? Reavel Post makes it ridiculously easy to share your ideas with the world. No setup, no stress—just write and hit publish.</p>

                <div className="btn-social-proof-container mt-4 flex justify-start items-center gap-6 place-self-start">
                    <div className="cta-buttons relative flex gap-2">
                        <CTAButton to="posts/create" className="group relative px-5 py-3 rounded-xl border-2 border-blue-900 transition-colors duration-150 cursor-pointer bg-gradient-to-t from-accent-darker to-accent text-sm text-foreground font-medium animate-shadow-pulse overflow-hidden hover:from-accent-darker hover:to-accent-darker focus:from-accent-darker focus:to-accent-darker active:from-blue-800 active:to-blue-800">
                            <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className='inline mr-2 size-3.5'>
                                <path d="M13 2L4.09344 12.6879C3.74463 13.1064 3.57023 13.3157 3.56756 13.4925C3.56524 13.6461 3.63372 13.7923 3.75324 13.8889C3.89073 14 4.16316 14 4.70802 14H12L11 22L19.9065 11.3121C20.2553 10.8936 20.4297 10.6843 20.4324 10.5075C20.4347 10.3539 20.3663 10.2077 20.2467 10.1111C20.1092 10 19.8368 10 19.292 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Try For Free
                            {/* <span className='size-24 rounded-full bg-white/30 absolute -bottom-5/3 left-1/2 -translate-x-1/2 blur-lg'></span> */}
                        </CTAButton>


                        <NavLink to="about/reavel-post" className="p-3 rounded-xl border-2 border-gray-800/50 text-sm text-muted bg-background-card duration-150 hover:bg-gradient-to-b hover:from-border-card hover:to-background-card hover:text-foreground hover:border-gray-700 focus:bg-gradient-to-b focus:from-border-card focus:to-background-card focus:text-foreground">
                            Learn More
                            <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className='inline ml-1 size-[1.2rem]'>
                                <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </NavLink>
                    </div>

                    <SocialProofSection />
                </div>
            </div>

            <BenefitSection className="w-68 -translate-x-12" />

        </section>
    )
}

export default HeroSection
