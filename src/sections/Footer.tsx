import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa"
export const Footer = () => {
    const socialIcons = [
        {
            icon: <FaFacebook className="size-5 fill-zinc-500" />
        },
        {
            icon: <FaInstagram className="size-5 fill-zinc-500" />
        },
        {
            icon: <FaYoutube className="size-5 fill-zinc-500" />
        }
    ]

    return (
        <footer className="py-24 bg-zinc-800/30">
            <div className="container">
                <div className="flex justify-between items-center">
                    <div>
                        <a href="/">
                            <img src="/img/LogoAguaS.png" alt="Siempre Logo" />
                        </a>
                    </div>
                    <nav className="hidden md:flex text-zinc-500 font-heading font-bold gap-12">
                        <a href="/blog" className="hover:text-white transition-colors">Blog</a>
                        <a href="#bottle-switcher" className="hover:text-white transition-colors">Tienda</a>
                        <a href="/contact" className="hover:text-white transition-colors">Contacto</a>
                    </nav>
                </div>
                <div className="mt-12 md:mt-48 md:flex justify-between  items-center">
                    <p className="text-zinc-400">
                        &copy; {new Date().getFullYear()} Agua Siempre. Todos los derechos reservados
                    </p>
                    <div className="mt-4 md:mt-0 flex gap-5">
                        {socialIcons.map((icon, iconIndex) => (
                            <div className="inline-flex size-10 bg-zinc-800 rounded-full items-center justify-center">
                                {icon.icon}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}