import { useState } from 'react';
import { Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="bg-accent/10 border border-accent/30 rounded-xl p-8 text-center">
        <p className="text-lg font-semibold text-accent">Grazie! Il tuo messaggio è stato inviato.</p>
        <p className="text-sm text-gray-600 mt-2">Ti risponderemo entro 24 ore lavorative.</p>
      </div>
    );
  }

  return (
    <form
      className="space-y-4 bg-white border border-gray-200 rounded-xl p-6"
      onSubmit={e => { e.preventDefault(); setSubmitted(true); }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">Nome e Cognome *</Label>
          <Input id="contact-name" type="text" required placeholder="Mario Rossi" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-email">Email *</Label>
          <Input id="contact-email" type="email" required placeholder="mario@esempio.it" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label htmlFor="contact-phone">Telefono</Label>
          <Input id="contact-phone" type="tel" placeholder="+39 000 000 0000" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="contact-business">Nome Attività</Label>
          <Input id="contact-business" type="text" placeholder="Nome della tua attività" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="contact-message">Messaggio *</Label>
        <Textarea id="contact-message" required rows={4} placeholder="Scrivi il tuo messaggio..." />
      </div>
      <div className="flex items-start gap-2">
        <Checkbox id="contact-gdpr" required className="mt-0.5" />
        <Label htmlFor="contact-gdpr" className="text-xs text-gray-600 font-normal leading-relaxed cursor-pointer">
          Acconsento al trattamento dei miei dati personali ai sensi del GDPR (Reg. UE 2016/679)
        </Label>
      </div>
      <Button type="submit" className="w-full flex items-center justify-center gap-2 py-3 h-auto">
        <Send size={16} /> Invia messaggio
      </Button>
    </form>
  );
}
