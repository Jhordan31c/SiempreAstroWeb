import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Environment } from "@react-three/drei";
import CanvasLoader from "../CanvasLoader";
import Button from "../3dsyntax/Button";

import BlueBottle from "../3dsyntax/Bluebottle";
import GreenBottle from "../3dsyntax/Greenbottle";

// Ice images from public folder
const leftIceSrc = "/img/iceleft.png";
const rightIceSrc = "/img/iceright.png";

// Scene: handles rotation & fade of bottles
const Scene: React.FC<{
  animRef: React.MutableRefObject<{ t: number; playing: boolean }>;
  selected: "gas" | "noGas";
}> = ({ animRef, selected }) => {
  const groupRef = useRef<THREE.Group>(null!);
  const gasRef = useRef<THREE.Group>(null!);
  const noGasRef = useRef<THREE.Group>(null!);

  useEffect(() => {
    // initialize opacities when selection changes
    animRef.current = { t: 0, playing: true };
    [
      { ref: gasRef, start: selected === "gas" ? 1 : 0 },
      { ref: noGasRef, start: selected === "noGas" ? 1 : 0 }
    ].forEach(({ ref, start }) => {
      ref.current.traverse(obj => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = (obj as THREE.Mesh).material as THREE.Material & { opacity: number };
          m.transparent = true;
          m.depthWrite = false;
          m.opacity = start;
        }
      });
    });
  }, [selected]);

  useFrame((_, delta) => {
    const { t, playing } = animRef.current;
    if (!playing) return;
    const duration = 1.5;
    let nt = t + delta;
    if (nt >= duration) {
      nt = duration;
      animRef.current.playing = false;
    }
    animRef.current.t = nt;
    const p = nt / duration;
    groupRef.current.rotation.y = p * 2 * Math.PI;

    const fades =
      selected === "gas"
        ? [{ ref: gasRef, fade: p }, { ref: noGasRef, fade: 1 - p }]
        : [{ ref: gasRef, fade: 1 - p }, { ref: noGasRef, fade: p }];

    fades.forEach(({ ref, fade }) => {
      ref.current.traverse(obj => {
        if ((obj as THREE.Mesh).isMesh) {
          const mat = (obj as THREE.Mesh).material;
          if (Array.isArray(mat)) mat.forEach(m => ((m as any).opacity = fade));
          else (mat as any).opacity = fade;
        }
      });
    });
  });

  return (
    <group ref={groupRef} position={[0, -2.9, 0]}>
      <group ref={gasRef}>
        <GreenBottle scale={1} />
      </group>
      <group ref={noGasRef}>
        <BlueBottle scale={1} />
      </group>
    </group>
  );
};

// Main: renders two buttons + Canvas + static ice PNGs
export const BottleSwitcher: React.FC = () => {
  const [selected, setSelected] = useState<"gas" | "noGas">("gas");
  const animRef = useRef({ t: 0, playing: false });
  const [animateText, setAnimateText] = useState(false);
  const [volume, setVolume] = useState("750 ml");

  useEffect(() => {
    setAnimateText(true);
  }, [selected]);


  // text for each variant
  const titles = {
    gas: "Agua con Gas",
    noGas: "Agua sin Gas",
  };
  const descs = {
    gas: "Disfruta de la chispa de nuestras burbujas refrescantes.",
    noGas: "Pura y cristalina, para tu sed sin efervescencia.",
  };


  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Buttons above model */}
      <div className="flex justify-center space-x-4">
        {(["gas", "noGas"] as const).map(key => (
          <button
            key={key}
            onClick={() => setSelected(key)}
            className={`px-4 py-2 rounded-full font-semibold text-sm transition border-2 ${selected === key
              ? "bg-white text-green-600 border-white"
              : "text-white border-white hover:bg-white hover:text-gray-600"
              }`}
          >
            {key === "gas" ? "Agua con Gas" : "Agua sin Gas"}
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center lg:flex-row lg:items-start lg:-ml-36 justify-center w-full max-w-5xl mx-auto space-y-6 lg:space-y-0 lg:space-x-2 lg:mt-32 sm:mt-16">
        <div className="w-full lg:w-1/4 text-center lg:text-left lg:mt-36">
          <h2
            key={selected + '-title'}           // force remount on change
            className="
            lg:-mt-5 text-3xl font-bold 
            bg-gradient-to-r 
            from-white 
            via-[#4d4d4d] 
            to-white 
            bg-[length:200%_100%] 
            bg-clip-text 
            text-transparent 
            animate-shimmer
          "
          >
            {titles[selected]}
          </h2>

          <h3 className="text-lg font-heading mt-4">{volume}</h3>

          <p
            key={selected + '-desc'}
            className="
          lg:mt-72 sm:mt-16 text-base opacity-80
          bg-gradient-to-r 
          from-white 
          via-[#4d4d4d] 
          to-white 
          bg-[length:200%_100%] 
          bg-clip-text 
          text-transparent 
          animate-shimmer
          "
          >
            {descs[selected]}
          </p>
        </div>

        <div className="w-full lg:w-3/4 flex flex-col justify-center">
          {/* wrap canvas + ice pngs in one relative box */}
          <div className="relative w-[300px] h-[600px] sm:w-[300px] sm:h-[600px] lg:w-[800px] lg:h-[800px] lg:-mt-20 mx-auto overflow-x-hidden">
            {/* Your 3D scene */}
            <Canvas className="w-full h-full">
              <ambientLight intensity={0.5} />
              <directionalLight intensity={0.5} position={[1.5, 1.5, 2]} />
              <React.Suspense fallback={<CanvasLoader />}>
                <Environment preset='city' />
                <Scene animRef={animRef} selected={selected} />
              </React.Suspense>
            </Canvas>

            {/* Ice cubes, absolutely positioned */}
            {/* adjust `bottom-[Xpx]` until they exactly sit at the bottle’s base */}
            <img
              src={leftIceSrc}
              alt="Ice Left"
              className="absolute 
                        w-[20%] h-auto
                        bottom-[10%] left-[5%]
                        sm:bottom-[4%]
                        sm:-left-[9%] sm:w-[40%] 
                        lg:bottom-[1%]
                        lg:left-[10%] lg:w-[30%] 
                        object-contain"
            />
            <img
              src={rightIceSrc}
              alt="Ice Right"
              className=" absolute
                          bottom-[10%] right-[5%]
                          w-[15%] h-auto
                          sm:bottom-[9%] sm:right-[0%] sm:w-[30%]
                          lg:bottom-[8%] lg:right-[18%] lg:w-[22%]
                          object-contain"
            />
          </div>
          <div className="mt-5 text-center lg:ml-7">
            <div className="text-base text-gray-500 line-through">S/17.00 soles</div>
            <div className="text-xl font-bold text-green-500">S/10.00 soles</div>
          </div>
          <div className="w-full flex flex-col sm:items-center sm:mt-10 lg:items-end lg:-mt-96 lg:ml-72">
            {/* ml selector */}
            <div className="flex space-x-3 lg:mb-32 sm:mb-10">
              <button
                onClick={
                  () => {
                    setVolume("750 ml")
                  }
                }
                className="px-4 py-2 rounded-full bg-white text-black font-medium shadow-md"
              >
                750 ml
              </button>
              <button
                onClick={
                  () => {
                    setVolume("1 L")
                  }
                }
                disabled
                className="px-4 py-2 rounded-full bg-gray-800 text-gray-500 font-medium opacity-50 cursor-not-allowed"
              >
                1 L
              </button>
              <button
                onClick={
                  () => {
                    setVolume("3 L")
                  }
                }
                disabled
                className="px-4 py-2 rounded-full bg-gray-800 text-gray-500 font-medium opacity-50 cursor-not-allowed"
              >
                3 L
              </button>
            </div>
            <Button children={"Comprar"} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BottleSwitcher;