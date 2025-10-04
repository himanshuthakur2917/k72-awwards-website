import ImageSection from "@/components/Agence/ImageSection.tsx";
import TextSection from "@/components/Agence/TextSection.tsx";
import React from "react";
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { useTransition } from "@/hooks/useTransition";
import { AnimatePresence } from "motion/react";

const Agence = () => {
    const {isTransitioning} = useTransition()

    return (
        <div className="h-full w-full ">
            {/* Navigation */}
            <div className="fixed top-4 right-4 z-20 flex gap-3">
                <Button asChild variant={'outline'} size={'sm'} className='text-sm border-2 text-black bg-white/90'>
                    <Link to='/'>Home</Link>
                </Button>
                <Button asChild variant={'outline'} size={'sm'} className='text-sm border-2 text-black bg-white/90'>
                    <Link to='/projects'>Projects</Link>
                </Button>
            </div>
            
            <div className="section-1 relative py-1">
                <AnimatePresence mode="wait">
                    {!isTransitioning && <ImageSection />}
                </AnimatePresence>
                <TextSection />
            </div>
            <div className="section-2 relative grid-agence gap-y-[10rem] gap-x-[2rem] pt-[30vh] px-[20vh] font-['Lusa-500'] text-[1.25rem] mb-[60vh]">
                <h2 className="[grid-area:a] ">Expertise</h2>
                <ul className="[grid-area:b] flex flex-col">
                    <li>Strategy</li>
                    <li>Advertising</li>
                    <li>Branding</li>
                    <li>Design</li>
                    <li>Content</li>
                </ul>
                <div className="[grid-area:d]">
                    <p>
                        Our Work_ Born in curiosity, raised by dedication and
                        fed with a steady diet of creativity.
                    </p>
                </div>
                <div className="[grid-area:e]">
                    <p>
                        Our Creative_ Simmering in an environment where talent
                        can come to a full boil. Encouraged to become the best
                        versions of ourselves.
                    </p>
                </div>
                <div className="[grid-area:f]">
                    <p>
                        Our Culture_ We’re open to each other. Period. The team
                        works together to create a space that makes us proud.
                    </p>
                </div>
            </div>
            <div className="section-3">
                
            </div>
        </div>
    );
};

export default Agence;
