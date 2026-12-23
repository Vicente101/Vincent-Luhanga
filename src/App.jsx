import { useLenis } from 'lenis/react';
import { AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import PageTransition from './components/layout/PageTransition';
import SmoothScroll from './components/layout/SmoothScroll';
import { RouterProvider, useRouter } from './lib/router';
import ContactPage from './pages/Contact';
import ExperiencePage from './pages/Experience';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import ProjectsPage from './pages/Projects';

const PAGES = {
    '/': Home,
    '/projects': ProjectsPage,
    '/experience': ExperiencePage,
    '/contact': ContactPage,
};

export default function App() {
    return (
        <RouterProvider>
            {/* Visitors who ask for reduced motion get every movement applied instantly. */}
            <MotionConfig reducedMotion="user">
                <SmoothScroll>
                    <a
                        href="#main"
                        className="sr-only z-[100] bg-primary px-4 py-2 font-semibold text-on-primary focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
                    >
                        Skip to content
                    </a>
                    <Navbar />
                    <AnimatedPages />
                </SmoothScroll>
            </MotionConfig>
        </RouterProvider>
    );
}

/**
 * The current page inside the curtain transition. The old page is covered, the window jumps to the
 * top while hidden, and the new page is revealed. Links with a #hash scroll to that section once the
 * new page is in place; on the same page they scroll straight there.
 */
function AnimatedPages() {
    const { location } = useRouter();
    const lenis = useLenis();
    const reduce = useReducedMotion();
    const Page = PAGES[location.path] ?? NotFound;
    const previousPath = useRef(null);

    const toTop = () => {
        lenis?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
    };

    useEffect(() => {
        const firstLoad = previousPath.current === null;
        const samePage = previousPath.current === location.path;
        previousPath.current = location.path;

        const goTo = () => {
            const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
            if (location.hash && !target) return;
            // The section's own scroll-margin keeps it clear of the navbar (Lenis reads it too).
            if (lenis) lenis.scrollTo(target ?? 0);
            else if (target) target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
            else window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
        };

        if (samePage) {
            goTo();
            return undefined;
        }
        if (!location.hash) return undefined;
        // Wait for the splash or the curtain to lift before scrolling to the section
        // (neither plays when reduced motion is on, so only a moment for layout then).
        const delay = reduce ? (firstLoad ? 400 : 100) : firstLoad ? 1500 : 950;
        const timer = setTimeout(goTo, delay);
        return () => clearTimeout(timer);
        // location.key changes on every navigation, including to the page already shown.
    }, [location.key, location.path, location.hash]);

    return (
        <AnimatePresence mode="wait" onExitComplete={toTop}>
            <div key={location.path}>
                <PageTransition>
                    <main id="main" tabIndex={-1} className="outline-none">
                        <Page />
                    </main>
                    <Footer cta={location.path !== '/contact'} />
                </PageTransition>
            </div>
        </AnimatePresence>
    );
}
