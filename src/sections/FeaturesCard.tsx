import { twMerge } from "tailwind-merge";
import { Card } from "../components/Card";
import { useEffect, useState } from "react";

const carData = [{
    image: "/img/Hydration Icon.png",
    title: "Hidratación sin límites",
    description: " Refresca tu cuerpo y mente con agua pura y natural. Vive cada momento con energía y bienestar, porque hidratarse es para siempre.",
    color: "cyan",
}, {
    image: "/img/24 Hours Support Icon.png",
    title: "Atención que Inspira",
    description: "Nuestro equipo te brinda un servicio excepcional, creando experiencias memorables en cada interacción.",
    color: "lime",
},
{
    image: "/img/Quality Service Icon.png",
    title: "Excelencia que Marca la Diferencia",
    description: "Cada producto refleja nuestro compromiso con la calidad superior, redefiniendo el estándar de excelencia.",
    color: "sky",
},
{
    image: "/img/Economy Icon.png",
    title: "Valor que Impulsa tu Ahorro",
    description: "Precios competitivos sin sacrificar calidad, ofreciéndote la mejor economía y el máximo rendimiento en cada inversión.",
    color: "indigo",
}];

export const FeaturesCardSection = () => {
    const [selectedCardIndex, setSelectedCardIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (isHovered) return;
         const timeout  = setTimeout(() => {
            setSelectedCardIndex((curr) => curr === carData.length - 1 ? 0 :  curr + 1);
        },3000);
        return () => clearTimeout(timeout);
    }, [selectedCardIndex, isHovered]);

    return (
        <section className="sm:py-52 overflow-x-clip">
            <div className="container">
                <h2 className="font-heading font-black text-4xl text-center md:text-5xl lg:text-6xl">🌊 Pureza que te impulsa, frescura que te renueva. 💧</h2>
                <div className="mt-36 lg:mt-48 flex">
                    <div className="flex flex-none gap-8">
                        {carData.map(({ image, title, description, color }, index) => (
                            <div 
                            key={index}
                            className="inline-flex transition-all duration-500"
                            onMouseEnter={() => setIsHovered(true)}
                            onMouseLeave={() => setIsHovered(false)}
                            style={{ transform: `translateX(calc((-100% - 2rem) * ${selectedCardIndex}))`}}>
                                <Card className="max-w-xs md:max-w-md" color={color}>
                                    <div className="flex justify-center -mt-28">
                                        <div className="inline-flex relative">
                                            <div className="absolute h-4 w-full top-[calc(100%+16px)] bg-zinc-950/70 rounded-[100%] group-hover:bg-zinc-950/30 [mask-image:radial-gradient(closest-side,black,transparent)]"></div>
                                            <img src={image} alt="IconService" className="size-40 group-hover:-translate-y-6 transition duration-300" />
                                        </div>
                                    </div>
                                    <h3 className="font-heading font-black text-3xl mt-12">
                                        {title}
                                    </h3>
                                    <p className="text-lg text-zinc-400 mt-4">
                                        {description}
                                    </p>
                                </Card>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex justify-center mt-10">
                    <div className="bg-zinc-950 inline-flex gap-4 p-2.5 rounded-full">
                        {carData.map(({ title }, cardIndex) => (
                            <div key={title} className={twMerge("size-2.5 bg-zinc-400 rounded-full cursor-pointer",
                                cardIndex === selectedCardIndex && "bg-zinc-300"
                            )}
                                onClick={() => setSelectedCardIndex(cardIndex)}
                            >

                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

    )
}