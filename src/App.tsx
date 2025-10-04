import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Agence from './pages/Agence';
import Projects from './pages/Projects';
import { useLocation } from 'react-router-dom';
import { TransitionProvider } from './context/TransitionContext';

interface RouteComponentsInterface {
  [key: string]: React.ComponentType;
}

const routeComponents: RouteComponentsInterface = {
  '/': Home,
  '/projects': Projects,
  '/agence': Agence
};

const App = () => {
    const location = useLocation();
    const [currentRoute, setCurrentRoute] = useState(location.pathname);
    const [isTransitioning, setIsTransitioning] = useState(false);

    useEffect(() => {
        // If route is different, hold the previous route during transition
        if (location.pathname !== currentRoute && !isTransitioning) {
            console.log(`🚀 Route change detected: ${currentRoute} → ${location.pathname}`);
            setIsTransitioning(true);
            
            // Wait for transition duration
            setTimeout(() => {
                console.log('🔄 Swapping to new route');
                setCurrentRoute(location.pathname);
                
                // Allow time for the new component to render, then end transition
                setTimeout(() => {
                    setIsTransitioning(false);
                    console.log('✅ Transition completed');
                }, 100);
            }, 1200); // Swap at peak of stair animation
        }
    }, [location.pathname , isTransitioning]);

    // Use currentRoute (held route) instead of location.pathname
    const Component = routeComponents[currentRoute] || routeComponents['/'];
    
    return (
        <div>
            <TransitionProvider value={{isTransitioning}}>
                <Component />
            </TransitionProvider>
        </div>
    );

};

export default App;