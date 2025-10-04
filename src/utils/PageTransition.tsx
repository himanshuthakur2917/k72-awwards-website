import { useRef, useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface PageTransitionProps {
    children: ReactNode;
}

interface Ref {
    current: HTMLElement | null;
}

function HomeTransition(stairsParentRef: Ref): gsap.core.Timeline {
    gsap.set(".stairs", { height: "100%", yPercent: 0 });

    const tl1 = gsap.timeline({
        onStart: () => {
            document.body.style.overflow = "hidden";
        },
    });

    tl1.to(stairsParentRef.current, {
        display: "block",
    });
    tl1.to(".stairs", {
        height: 0,
        stagger: {
            amount: 0.6,
            from: "end",
        },
        ease: "power2.out",
    });

    tl1.to(stairsParentRef.current, {
        display: "none",
    });

    return tl1;
}

function PageChangeTransition(stairsParentRef: Ref): gsap.core.Timeline {
    gsap.set(".stairs", { height: "100%", yPercent: 0 });

    const tl2 = gsap.timeline({
        onStart: () => {
            document.body.style.overflow = "hidden";
        },
    
    });

    tl2.to(stairsParentRef.current, {
        display: "block",
    });

    tl2.from(".stairs", {
        height: 0,
        stagger: {
            amount: 0.6,
            from: "end",
        },
        ease: "power2.out",
    });

    tl2.to(".stairs", {
        yPercent: 100,
        stagger: {
            amount: 0.6,
            from: "end",
        },
        ease: "power2.out",
    });


    tl2.to(stairsParentRef.current, {
        display: "none",
    });

    return tl2;
}

const PageTransition = ({ children }: PageTransitionProps) => {
    const pageDivRef = useRef(null);
    const stairsParentRef = useRef(null);
    const location = useLocation();

    const [isFirstLoad, setIsFirstLoad] = useState(true);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const [currentPath, setCurrentPath] = useState(location.pathname);

    // Detect route changes and trigger transition
    useEffect(() => {
        console.log(location.pathname, currentPath);
        if (location.pathname !== currentPath) {
            console.log(
                `🚀 PageTransition: Route change detected: ${currentPath} → ${location.pathname}`
            );
            setIsTransitioning(true);
        }
    }, [location.pathname, currentPath]);

    useGSAP(
        () => {
            if (!isTransitioning && !isFirstLoad) return;

            let timeline: gsap.core.Timeline | null = null;


            console.log(
                `Navigation to: ${location.pathname}, isFirstLoad: ${isFirstLoad}`
            );

            if (isFirstLoad) {
                timeline = HomeTransition(stairsParentRef);
                // Disable all ScrollTriggers during transition
                ScrollTrigger.getAll().forEach((trigger) => trigger.disable())
                console.log("🏠 Running HomeTransition for FIRST LOAD");
            } else if (isTransitioning) {
                timeline = PageChangeTransition(stairsParentRef);
                // Disable all ScrollTriggers during transition
                ScrollTrigger.getAll().forEach((trigger) => trigger.disable())
                console.log("🔄 Running PageChangeTransition for ROUTE CHANGE");
            }

            if (timeline !== null) {
                timeline.eventCallback("onComplete", () => {
                    // Re-enable all ScrollTriggers
                    ScrollTrigger.getAll().forEach(trigger => trigger.enable())
                    
                    // Refresh all ScrollTriggers - Recalculates positions
                    ScrollTrigger.refresh()
                    
                    document.body.style.overflow = "visible";
                    setIsTransitioning(false);

                    if (isFirstLoad) {
                        setIsFirstLoad(false);
                        setCurrentPath(location.pathname);
                        console.log(
                            "✅ HomeTransition completed! All future navigations will use PageChangeTransition"
                        );
                    } else {
                        setCurrentPath(location.pathname);
                        console.log("✅ PageChangeTransition completed!");
                    }
                });
            }
        },
        {
            dependencies: [isTransitioning, isFirstLoad, location.pathname],
            scope: stairsParentRef,
        }
    );

    return (
        <div className="h-full w-full">
            <div
                ref={stairsParentRef}
                className="h-screen w-full absolute inset-x-0 z-1000"
                style={{ display: "none" }}
            >
                <div className="h-full w-full flex">
                    <div className="stairs h-full w-[12.5%] bg-black"></div>
                    <div className="stairs h-full w-[12.5%] bg-black"></div>
                    <div className="stairs h-full w-[12.5%] bg-black"></div>
                    <div className="stairs h-full w-[12.5%] bg-black"></div>
                    <div className="stairs h-full w-[12.5%] bg-black"></div>
                    <div className="stairs h-full w-[12.5%] bg-black"></div>
                    <div className="stairs h-full w-[12.5%] bg-black"></div>
                    <div className="stairs h-full w-[12.5%] bg-black"></div>
                </div>
            </div>
                <AnimatePresence mode="wait">
                <motion.div
                    key={location.pathname}
                    initial={{ opacity: 0, scale: 1.3 }}
                    animate={{ 
                        opacity: 1, 
                        scale: 1, 
                        transition: { duration: 1, delay: 0.3, ease: "easeOut" } 
                    }}
                    exit={{ 
                        scale: 1.3, 
                        transition: { duration: 0.8, delay: 0.3, ease: "easeIn" } 
                    }}
                    onAnimationComplete={() => {
                        ScrollTrigger.refresh()
                    }}
                    ref={pageDivRef} 
                    className="pageContainer relative"
                >
                    {children}
                </motion.div>
            </AnimatePresence>

        </div>
    );
};

export default PageTransition;