
import React, { useState } from 'react';
import { Mail, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import pb from '@/lib/pocketbaseClient';

// Map the requested display labels to the existing database enum values
const HELP_OPTIONS = [
  { value: 'general_inquiry', label: 'Grocery spending insights' },
  { value: 'technical_support', label: 'Price inflation tracking' },
  { value: 'billing', label: 'Budgeting help' },
  { value: 'feedback', label: 'Price comparisons' },
  { value: 'other', label: 'Family shopping analysis' },
];

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', help_needed: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, help_needed: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.help_needed) {
      setErrorMsg('Name, Email, and your area of interest are required.');
      return;
    }
    
    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      // Find the display label to save as the "message" (since message is required in the DB schema)
      const selectedLabel = HELP_OPTIONS.find(opt => opt.value === formData.help_needed)?.label;

      // Backend integration: Save to PocketBase database
      await pb.collection('contact_submissions').create({
        name: formData.name,
        email: formData.email,
        help_needed: formData.help_needed,
        message: `Selected interest: ${selectedLabel} | Launch and early-access email consent v1 (2026-12-31)` // Populating required field from legacy schema
      }, { $autoCancel: false });

      setIsSuccess(true);
      toast.success('You\'re on the list. We\'ll let you know when CartIQ launches and may invite early users to beta test');
      setFormData({ name: '', email: '', help_needed: '' });
    } catch (err) {
      console.error('Submission error:', err);
      setErrorMsg('Something went wrong. Please try again later.');
      toast.error('Failed to send message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="waiting-list" className="scroll-mt-24 py-20 lg:py-24" aria-labelledby="waiting-list-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            
            {/* Left - Heading & Info */}
            <div className="space-y-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-mint" strokeWidth={2} />
              </div>
              <div>
                <h2 id="waiting-list-heading" className="text-3xl lg:text-4xl font-bold mb-4">
                  Join the CartIQ waiting list
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed max-w-[40ch]">
                  Get CartIQ launch news and optional early-access updates while the app is in development.
                </p>
              </div>
            </div>

            {/* Right - Form */}
            <div className="bg-[hsl(200,20%,12%)]/50 rounded-2xl p-6 sm:p-8 border border-border/50">
              {isSuccess ? (
                <div className="flex flex-col items-center justify-center text-center py-12 space-y-4" aria-live="polite">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-8 h-8 text-mint" />
                  </div>
                  <h3 className="text-2xl font-bold">Thanks for signing up!</h3>
                  <p className="text-muted-foreground">
                    We've got your details and will contact you about launch or optional early access.
                  </p>
                  <Button 
                    variant="outline" 
                    className="mt-6 border-primary/20 hover:bg-primary/10 transition-smooth"
                    onClick={() => setIsSuccess(false)}
                  >
                    Sign up another email
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-sm font-medium text-foreground/90">Name <span className="text-mint">*</span></Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Maya Chen"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground h-12 focus-visible:ring-primary transition-smooth"
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-foreground/90">Email <span className="text-mint">*</span></Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="maya@example.com"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="bg-input border-border text-foreground placeholder:text-muted-foreground h-12 focus-visible:ring-primary transition-smooth"
                        disabled={isSubmitting}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="help_needed" className="text-sm font-medium text-foreground/90">
                        What would help most? <span className="text-mint">*</span>
                      </Label>
                      <Select 
                        value={formData.help_needed} 
                        onValueChange={handleSelectChange} 
                        disabled={isSubmitting}
                      >
                        <SelectTrigger id="help_needed" aria-label="What would help most?" className="bg-input border-border text-foreground h-12 focus:ring-primary transition-smooth">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border">
                          {HELP_OPTIONS.map((option) => (
                            <SelectItem 
                              key={option.value} 
                              value={option.value}
                              className="focus:bg-primary/10 focus:text-mint transition-smooth cursor-pointer"
                            >
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="text-sm text-destructive font-medium bg-destructive/10 p-3 rounded-lg border border-destructive/20" role="alert">
                      {errorMsg}
                    </p>
                  )}
                  
                  <div className="pt-2 space-y-4">
                    <p className="text-sm text-muted-foreground">
                      By joining, you agree to emails from CartIQ about launch and possible early access.
                      You can unsubscribe at any time by replying or emailing <a className="underline" href="mailto:Info@cartiq.tech">Info@cartiq.tech</a>.
                      See our <a className="underline" href="/privacy-policy/#website" target="_blank" rel="noopener noreferrer">privacy policy (opens in a new tab)</a>.
                    </p>
                    <Button 
                      type="submit" 
                      className="w-full bg-primary text-accent-foreground hover:bg-primary/90 h-12 font-semibold transition-all duration-200 active:scale-[0.98]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        'Join the CartIQ waiting list'
                      )}
                    </Button>
                    

                  </div>
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
