import { CutCornerButton } from "../components/CutCornerButton"
import { Hexagon } from "../components/Hexagon"
import { Circle } from "../components/Circle"
import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

export const CallToAction = () => {

    const leafReaf = useRef(null);
    const dropwater = useRef(null);

    const { scrollYProgress: atomScrollYProgress } = useScroll({
        target: leafReaf,
        offset: ["start end", "end start"],
    });

    const { scrollYProgress: dropwaterScrollYProgress } = useScroll({
        target: dropwater,
        offset: ["start end", "end start"],
    });

    const cubeRotate = useTransform(atomScrollYProgress, [0, 1], [0, 45]);
    const dropwaterRotate = useTransform(dropwaterScrollYProgress, [0, 1], [0, 45]);


    return (
        <section className="py-60 overflow-hidden">
            <div className="container">
                <div className="relative">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <Hexagon className="" size={700} />
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <Hexagon className="" size={1100} reverse duration={40} />
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <Circle className="absolute left-0 -top-[400px]" animate>
                            <motion.img src="/img/WaterDroplets.png" alt="WaterDrop" ref={dropwater} className="w-auto h-48 filter brightness-90" style={{ rotate: dropwaterRotate, }} />
                        </Circle>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                        <Circle className="absolute -left-[600px] -top-[70px]" animate>
                            <motion.img src="/img/LeafS.png" alt="Atom3D" className="w-auto h-48" style={{ rotate: cubeRotate, }} ref={leafReaf} />
                        </Circle>
                    </div>
                    <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-center">Únete al <span className="block"> cambio </span></h2>
                    <p className="text-xl lg:text-2xl text-zinc-400 text-center max-w-sm mx-auto mt-8">🤝 Estamos construyendo el futuro, ¿vienes?</p>
                    <div className="flex justify-center mt-12">
                        <CutCornerButton> Unetenos </CutCornerButton>
                    </div>
                </div>
            </div>
        </section>
    )
}