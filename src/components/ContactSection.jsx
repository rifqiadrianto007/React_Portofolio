import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Github, Instagram, Linkedin, PenLine, Youtube } from "lucide-react";
import { Button, TextField } from "@/design-system";

const socials = [
    { label: "GitHub", href: "https://github.com/rifqiadrianto007", icon: Github },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rifqiadrianto/", icon: Linkedin },
    { label: "Instagram", href: "https://www.instagram.com/rifqi_adrianto/", icon: Instagram },
    { label: "YouTube", href: "https://www.youtube.com/@rifqi_adrianto1603", icon: Youtube },
    { label: "Blog", href: "https://rifqiadrianto.blogspot.com/", icon: PenLine },
];

export const ContactSection = () => {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validasi input
        if (!formData.name || !formData.email || !formData.message) {
            toast({
                title: "Some fields are empty",
                description: "Fill in your name, email and message.",
                variant: "destructive",
            });
            return;
        }

        setIsSubmitting(true);

        try {
            // Mengirim email menggunakan EmailJS
            const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                // emailJS API key
                body: JSON.stringify({
                    service_id: 'service_pir47yu',
                    template_id: 'template_v6yyhxo',
                    user_id: 'a3B9jfv8Jq8C2ZXXB',
                    template_params: {
                        from_name: formData.name,
                        from_email: formData.email,
                        message: formData.message,
                    }
                })
            });

            if (response.ok || response.status === 200) {
                toast({
                    title: "Message sent",
                    description: "Thank you. I'll get back to you soon.",
                });
                // Reset form setelah berhasil
                setFormData({ name: '', email: '', message: '' });
            } else {
                throw new Error('Failed to send message');
            }
        } catch (error) {
            console.error('Error sending email:', error);
            toast({
                title: "Message not sent",
                description: "Try again in a moment, or email me directly.",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="pf-section">
            <div className="pf-wrap contact">
                <div>
                    <h2 className="ds-t-section">Got an idea? Let's talk.</h2>
                    <div className="contact__details">
                        <p className="ds-t-lead pf-muted">
                            A project, a collaboration, a role on your team, or just a question.
                            Tell me a little about it and I'll get back to you soon.
                        </p>
                        <p className="ds-t-lead">
                            <a className="ds-link" href="mailto:rifqiadrianto55@gmail.com">rifqiadrianto55@gmail.com</a>
                            <br />
                            <span className="pf-muted">Jember, East Java, Indonesia</span>
                        </p>
                        <ul className="socials">
                            {socials.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <li key={social.label}>
                                        <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label}>
                                            <Icon aria-hidden="true" />
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    <TextField label="Your name" name="name" autoComplete="name" required value={formData.name} onChange={handleChange} />
                    <TextField label="Your email" type="email" name="email" autoComplete="email" required value={formData.email} onChange={handleChange} />
                    <TextField as="textarea" label="Your message" name="message" required value={formData.message} onChange={handleChange} />
                    <div>
                        <Button type="submit" size="lg" disabled={isSubmitting}>
                            {isSubmitting ? "Sending..." : "Send message"}
                        </Button>
                    </div>
                </form>
            </div>
        </section>
    );
};
