import React from "react";
import Video from "./Video";

const TopText = () => {
    return (
        <div className="font-[Lusa-300] flex flex-col justify-center items-center pt-3">
            <div className="text-[8rem] leading-[7rem] tracking-[0.15rem]  uppercase text-white">The spark for</div>
            <div className="text-[8rem] leading-[7rem] tracking-[0.15rem] uppercase text-white flex justify-center ">
                all
                <div className="h-[6rem] w-[14rem] rounded-full overflow-hidden">
                    <Video />
                </div>
                things
            </div>
            <div className="text-[8rem] leading-[7rem] tracking-[0.15rem] uppercase text-white">creative</div>
        </div>
    );
};

export default TopText;
