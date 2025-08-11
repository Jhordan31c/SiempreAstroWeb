import { CutCornerButton } from "../components/CutCornerButton";
import { Hexagon } from "../components/Hexagon";
import { Circle } from "../components/Circle";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export const HeroSection = () => {

    const leafRef = useRef(null);
    const atom = useRef(null);
    const dropwater = useRef(null);

    const { scrollYProgress: leafScrollYProgress } = useScroll({
        target: leafRef,
        offset: ["start end", "end start"],
    });

    const { scrollYProgress: atomScrollYProgress } = useScroll({
        target: atom,
        offset: ["start end", "end start"],
    });

    const { scrollYProgress: dropwaterScrollYProgress } = useScroll({
        target: dropwater,
        offset: ["start end", "end start"],
    });


    const cubeRotate = useTransform(leafScrollYProgress, [0, 1], [-90, 45]);
    const atomRotate = useTransform(atomScrollYProgress, [0, 1], [0, 45]);
    const dropwaterRotate = useTransform(dropwaterScrollYProgress, [0, 1], [20, -20]);

    return (
        <section className="py-24 md:py-52 overflow-x-clip">
            <div className="container">
                <p className="uppercase text-center font-semibold from-[#5EA2EF] to-[#0072F5] text-3xl lg:text-2xl">Presentamos<span className="tracking-tight uppercase inline font-semibold from-[#5EA2EF] to-[#0072F5] text-3xl lg:text-2xl bg-clip-text text-transparent bg-gradient-to-b [text-shadow:_0_3px_0_rgb(0_0_0_/_10%)]"> Siempre</span></p>
                <h1 className="font-heading font-black text-5xl text-center lg:text-6xl mt-4 max-w-2xl mx-auto">Pureza y Calidad en cada gota</h1>
                <p className="text-center text-xl md:text-2xl mt-6 text-zinc-400 max-w-xl mx-auto">Agua de mesa para hoy, mañana y siempre.</p>
                <div className="flex justify-center mt-10 ">
                    <CutCornerButton className="z-10"> Unetenos </CutCornerButton>
                </div>
            </div>
            <div className="flex justify-center lg:mt-14 md:mt-10 sm:mt-36">
                <div className='inline-flex relative z-0'>
                    <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                        <Hexagon className='size-[1100px]' size={1100} />
                    </div>
                    <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                        <Hexagon className='size-[2100px]' size={2000} reverse />
                    </div>
                    <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                        <Circle size={240} animate className='absolute left-[310px] lg:-top-[970px] md:-top-[960px] sm:-top-[960px] pl-4'>
                            <motion.img src="/img/LeafS.png" alt="Atom3D" className="w-auto h-48" style={{ rotate: cubeRotate, }} ref={leafRef} />
                        </Circle>
                    </div>
                    <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                        <Circle size={240} animate className='absolute left-[170px] top-[280px]'>
                            <motion.img src="/img/WaterDroplets.png" alt="WaterDrop" ref={dropwater} className="w-auto h-48 filter brightness-90" style={{ rotate: dropwaterRotate, }} />
                        </Circle>
                    </div>
                    <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>
                        <Circle size={240} className='absolute -left-[600px] -top-[80px]'>
                            <motion.img src="/img/3d-atoms.png" alt="Leaf" className="w-auto h-auto" ref={atom} style={{ rotate: atomRotate, }} />
                        </Circle>
                    </div>
                    <img
                        src="/img/Water-Bottle.png"
                        alt="waterBottle shadow"
                        className="absolute w-auto h-auto blur-lg opacity-50 -z-10 top-0 left-0"
                    />
                    <img src="/img/Water-Bottle.png" alt="WaterBottle" className="w-auto h-auto" />
                </div>
            </div>
            <div className='flex justify-center flex-col items-center sm:mt-80 mt-40 md:mt-40 gap-4'>
                <div className='h-10 w-5 outline outline-[6px] justify-center pt-2 outline-cyan-600/20 inline-flex rounded-full'>
                    <motion.div
                        animate={{
                            translateY: 12,
                            opacity: 0.2,
                        }}
                        transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'linear',
                            repeatType: "loop",
                        }}
                        className='h-3 w-1 bg-cyan-600 rounded-full'
                    />
                </div>
                <p className='uppercase text-zync-500 font-extrabold tracking-wider'>Desliza para ver más</p>
            </div>
        </section>
    )
};