import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, User, Mail, Globe, MessageSquare } from 'lucide-react';
import { useState } from 'react';

interface ContactModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export const ContactModal = ({ isOpen, onClose }: ContactModalProps) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        country: '',
        description: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Construct mailto link
        const subject = `Contact from Protocol: ${formData.name} (${formData.country})`;
        const body = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0ACountry: ${formData.country}%0D%0A%0D%0AMessage:%0D%0A${formData.description}`;

        window.location.href = `mailto:jmysha75@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-[101] p-4"
                    >
                        <div className="bg-[#111] border border-white/10 rounded-2xl p-8 relative overflow-hidden shadow-2xl">
                            {/* Glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 blur-[80px] rounded-full pointer-events-none" />

                            <button
                                onClick={onClose}
                                className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                <Mail className="w-8 h-8 text-neon-blue" /> Let's Connect
                            </h3>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400 font-mono flex items-center gap-2">
                                        <User className="w-4 h-4" /> Name
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors placeholder:text-gray-600"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-sm text-gray-400 font-mono flex items-center gap-2">
                                            <Mail className="w-4 h-4" /> Email
                                        </label>
                                        <input
                                            type="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors placeholder:text-gray-600"
                                            placeholder="john@doe.com"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm text-gray-400 font-mono flex items-center gap-2">
                                            <Globe className="w-4 h-4" /> Country
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.country}
                                            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                                            className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-neon-blue transition-colors placeholder:text-gray-600"
                                            placeholder="Country"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm text-gray-400 font-mono flex items-center gap-2">
                                        <MessageSquare className="w-4 h-4" /> Description
                                    </label>
                                    <textarea
                                        required
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg p-3 h-32 text-white focus:outline-none focus:border-neon-blue transition-colors resize-none placeholder:text-gray-600"
                                        placeholder="Project details or inquiry..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full mt-4 bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-neon-blue hover:text-white transition-all duration-300"
                                >
                                    <Send className="w-5 h-5" />
                                    TRANSMIT MESSAGE
                                </button>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
