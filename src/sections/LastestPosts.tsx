import type { CollectionEntry } from "astro:content";
import { Card } from "../components/Card";
import { Tag } from "../components/Tag";
import { getPostColorFromCategory } from "../utils/postUtils";
import { CutCornerButton } from "../components/CutCornerButton";
import { twMerge } from "tailwind-merge";
import { useScroll, motion, useTransform } from "framer-motion";
import { useRef } from "react";

export const LastestPosts = (props: {
    lastestPosts: CollectionEntry<"blog">[];
}) => {

    const { lastestPosts } = props;
    const targetRef = useRef(null);

    const { scrollYProgress: targetScrollYProgress } = useScroll({
        target: targetRef,
        offset: ["start end", "start center"],
    });

    const margintop = useTransform(targetScrollYProgress, [0, 1], [0, 64]);

    return (
        <section className="lg:mt-48 sm:py-52">
            <div className="container">
                <div className="max-w-3xl mx-auto">
                    <h2 className="font-heading font-black text-4xl md:text-5xl lg:text-6xl text-center">Nada es para{" "} {" "}
                        <span className="text-current drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                            siempre
                        </span> ... salvo esto</h2>
                    <p className="text-xl text-center lg:text-2xl text-zinc-400 mt-8">Porque creemos en evolucionar sin perder lo esencial: lo que te prometimos desde el primer día. Siempre.</p>
                </div>
                <div className="mt-16 md:mt-28 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex flex-col gap-8">
                        {lastestPosts.map(({ data: { title, description, category }
                        }, postIndex) => (
                            <Card key={postIndex} color={getPostColorFromCategory(category)}
                                className={twMerge((postIndex === 1 || postIndex === 3) && "md:hidden")}>
                                <Tag color={getPostColorFromCategory(category)}> {category} </Tag>
                                <h3 className="font-heading font-black text-3xl mt-4"> {title} </h3>
                                <p className="text-lg text-zinc-400 mt-4">{description}</p>
                            </Card>
                        ))}
                    </div>
                    <motion.div className="hidden md:flex flex-col gap-8 mt-16"
                        style={{ marginTop: margintop, }}
                        ref={targetRef}>
                        {lastestPosts.map(({ data: { title, description, category }
                        }, postIndex) => (
                            <Card key={postIndex} color={getPostColorFromCategory(category)}
                                className={twMerge((postIndex === 0 || postIndex === 2) && "md:hidden")}>
                                <Tag color={getPostColorFromCategory(category)}> {category} </Tag>
                                <h3 className="font-heading font-black text-3xl mt-4"> {title} </h3>
                                <p className="text-lg text-zinc-400 mt-4">{description}</p>
                            </Card>
                        ))}
                    </motion.div>
                </div>
                <div className="flex justify-center mt-48 md:mt-32">
                    <a href="/blog">
                        <CutCornerButton>Leer blog</CutCornerButton>
                    </a>
                </div>
            </div>
        </section>
    )
}