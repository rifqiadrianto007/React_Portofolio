import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Button, TextField } from "@/design-system";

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
                    <h2 className="ds-t-section">Let's build something.</h2>
                    <div className="contact__details">
                        <p className="ds-t-lead pf-muted">
                            I'm always open to talking about full-stack web development.
                        </p>
                        <p className="ds-t-lead">
                            <a className="ds-link" href="mailto:rifqiadrianto55@gmail.com">rifqiadrianto55@gmail.com</a>
                            <br />
                            <span className="pf-muted">Jember, East Java, Indonesia</span>
                        </p>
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
