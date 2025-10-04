import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useState } from "react";
import RenderImageOnScroll from "@/utils/RenderImageOnScroll";
import { images } from "@/utils/ImagePaths";
import { motion } from "motion/react";

const ImageSection = () => {
    const imageDivRef = useRef(null);

    const [ImgIndex, setImgIndex] = useState(0);

    gsap.registerPlugin(ScrollTrigger);
    useGSAP(() => {
        ScrollTrigger.create({
            trigger: imageDivRef.current,
            markers:true,
            start: "top 20%",
            end: "top -180%",
            scrub: 1,
            pin: true,
            onUpdate: (self) => {
                setImgIndex(Math.floor(self.progress * (images.length - 1)));
            },
        });
    });
    return (
        <>
            
                <motion.div
                initial={{opacity:0}}
                animate={{opacity:1 , transition: {duration:0.3 , delay:2.1}}}
                exit={{opacity:0.9 , transition: {duration:4}}} 
                className="h-full w-full">
                <div
                    ref={imageDivRef}
                    className="img-section absolute border-2 border-red-700 left-[29.5%] top-[10%] h-[17rem] w-[13rem] rounded-3xl overflow-hidden"
                >
                    <RenderImageOnScroll idx={ImgIndex} />
                </div>
            </motion.div>
        </>
    );
};

export default ImageSection;
