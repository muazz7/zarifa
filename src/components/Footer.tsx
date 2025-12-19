import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const socialLinks = [
    { name: 'Facebook', icon: FaFacebook, url: 'https://www.facebook.com/share/17aBhqaNEr/?mibextid=wwXIfr' },
    { name: 'Instagram', icon: FaInstagram, url: 'https://www.instagram.com/zarysha._?igsh=NzV4Nm9hbWs4OWVk' },
    { name: 'WhatsApp', icon: FaWhatsapp, url: 'https://wa.me/+8801783575128' },
];

export const Footer = () => {
    return (
        <footer className="py-8 bg-black/80 backdrop-blur-sm border-t border-white/5 relative z-10">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                <div>
                    &copy; {new Date().getFullYear()} Zarifa Jahan Mysha. All rights reserved.
                </div>

                <div className="flex gap-6">
                    {socialLinks.map((social) => (
                        <a
                            key={social.name}
                            href={social.url}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-white transition-colors"
                        >
                            <social.icon className="w-4 h-4" />
                            <span className="sr-only">{social.name}</span>
                        </a>
                    ))}
                </div>
            </div>
            {/* Bottom glow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-20 bg-neon-purple/5 blur-[50px] pointer-events-none" />
        </footer>
    );
};
