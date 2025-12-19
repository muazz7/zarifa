import { Hero } from '../components/Hero';
import { TechStack } from '../components/TechStack';
import { About } from '../components/About';

export const Home = () => {
    return (
        <main className="overflow-hidden">
            <Hero />
            <TechStack />
            <About />
        </main>
    );
};
