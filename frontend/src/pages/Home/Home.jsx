import HeroSection from '@homePage/sections/HeroSection';
import FeedbackSection from '@homePage/sections/FeedbackSection';
import Decoration from '@components/Decorations';
import Header from '@components/Header';

const Home = () => {
    return (
        <main className='container max-w-6xl mx-auto box-content'>
            {/* circular gradient decoration */}
            <Decoration className="size-260 bg-radial-[at_50%_50%] from-blue-900/52 to-background/0 to-70% -top-[80%] left-1/2 -translate-x-1/2 animate-[pulse_4s_ease-in-out_infinite]" />

            <Header />
            <HeroSection />
            <div className="feedback-users-wrapper space-y-3">
                <FeedbackSection />
                <FeedbackSection reversed />

            </div>
        </main>
    )
}

export default Home
