import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";
import { toast } from "sonner";

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (_e: FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true);
    toast.info("Sending message...", {
      description: "You'll be redirected to confirm the submission.",
      duration: 3000,
    });

    setTimeout(() => setIsSubmitting(false), 2000);
  };

  return (
    <div className="bg-card/80 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-border/60 hover:border-royal/40 transition-all shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-foreground">Send me a message</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Got a role, project idea, or question? Drop me a message below.
        </p>
      </div>

      <form
        action="https://formsubmit.co/mdadilraza510@gmail.com"
        method="POST"
        onSubmit={handleSubmit}
        className="space-y-4"
        target="_blank"
      >
        <input type="text" name="_honey" style={{ display: "none" }} aria-label="honeypot" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_next" value={window.location.href} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              className="bg-background/80 border-border/60 focus:border-royal rounded-xl"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              className="bg-background/80 border-border/60 focus:border-royal rounded-xl"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Input
            id="subject"
            name="_subject"
            placeholder="What is this regarding?"
            required
            className="bg-background/80 border-border/60 focus:border-royal rounded-xl"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            name="message"
            placeholder="Your message here..."
            required
            className="min-h-[140px] bg-background/80 border-border/60 focus:border-royal rounded-xl"
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-royal hover:bg-royal/90 text-white rounded-xl h-11 font-semibold shadow-md shadow-royal/20"
        >
          {isSubmitting ? (
            "Sending..."
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Send Message
            </>
          )}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
