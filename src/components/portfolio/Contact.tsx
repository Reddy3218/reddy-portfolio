import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const contacts = [
  {
    Icon: Mail,
    label: "Email",
    value: "harshavardhandevarapalli32@gmail.com",
    href: "mailto:harshavardhandevarapalli32@gmail.com",
  },
  { Icon: Phone, label: "Phone", value: "+91 9063643056", href: "tel:+919063643056" },
  { Icon: Github, label: "GitHub", value: "github.com/Reddy3218", href: "https://github.com/Reddy3218" },
  { Icon: Linkedin, label: "LinkedIn", value: "Connect on LinkedIn", href: "#" },
];

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill out all fields");
      return;
    }
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:harshavardhandevarapalli32@gmail.com?subject=${subject}&body=${body}`;
    toast.success("Opening your email app to send the message…");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container max-w-5xl">
        <SectionHeader
          eyebrow="Get in Touch"
          title="Let's Work"
          highlight="Together"
          description="Have a project in mind? I'd love to hear from you. Send me a message!"
        />

        <div className="text-center mb-12">
          <Button asChild variant="hero" size="lg">
            <a href="mailto:harshavardhandevarapalli32@gmail.com">
              <Mail className="mr-2 h-4 w-4" /> Email Me Directly
            </a>
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl bg-card/60 border border-border p-7 shadow-card"
          >
            <h3 className="text-xl font-semibold mb-6">Contact Information</h3>
            <div className="space-y-5">
              {contacts.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-muted/60 text-primary flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                    <c.Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">{c.label}</p>
                    <p className="text-sm group-hover:text-primary transition-colors break-all">
                      {c.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            onSubmit={onSubmit}
            className="rounded-2xl bg-card/60 border border-border p-7 space-y-4 shadow-card"
          >
            <h3 className="text-xl font-semibold mb-2">Send a Message</h3>
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your message..."
              />
            </div>
            <Button type="submit" variant="hero" className="w-full" size="lg">
              <Send className="mr-2 h-4 w-4" /> Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};