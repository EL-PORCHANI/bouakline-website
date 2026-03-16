# 📱 WhatsApp-Integrated Form System Guide

> Complete implementation guide for connecting forms directly to WhatsApp

---

## 🎯 System Overview

Your form system will work like this:

```
User Fills Form → Form Validates → Message Built → WhatsApp Opens → Message Sends to Boutique
```

### How It Works

1. **User fills form** with their information
2. **Form validates** the data
3. **Message is built** with all information
4. **WhatsApp link opens** with pre-filled message
5. **User sends** directly to boutique WhatsApp

---

## 📋 Complete Implementation

### Step 1: Update Your WhatsApp Configuration

**File: `src/constants/whatsapp.ts`** (New file to create)

```typescript
// WhatsApp configuration for all forms
export const WHATSAPP_CONFIG = {
  // Your boutique WhatsApp numbers (add both store locations)
  boutiques: {
    centre_urbain_nord: {
      name: "Joaillerie Bouakline - Centre Urbain Nord",
      phone: "21671123456", // Replace with actual number (country code + number)
      address: "Centre Urbain Nord, Tunis",
    },
    rue_lac_victoria: {
      name: "Joaillerie Bouakline - Rue Lac Victoria",
      phone: "21671654321", // Replace with actual number
      address: "Rue Lac Victoria, Tunis",
    },
  },

  // Default boutique for general inquiries
  default: "21671123456", // Main store number

  // Message templates
  templates: {
    reservation: {
      title: "Réservation de Rendez-vous",
      emoji: "📅",
    },
    collection: {
      title: "Réservation de Pièce",
      emoji: "💎",
    },
    contact: {
      title: "Message de Contact",
      emoji: "📨",
    },
  },
};

/**
 * Build WhatsApp link with pre-filled message
 * @param phoneNumber - WhatsApp phone number (without +)
 * @param message - Message text
 * @returns WhatsApp link
 */
export const buildWhatsAppLink = (phoneNumber: string, message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

/**
 * Open WhatsApp with message
 * @param phoneNumber - WhatsApp phone number (without +)
 * @param message - Message text
 */
export const openWhatsApp = (phoneNumber: string, message: string): void => {
  const link = buildWhatsAppLink(phoneNumber, message);
  window.open(link, "_blank", "noopener,noreferrer");
};
```

---

### Step 2: Create Reservation Form Component

**File: `src/components/forms/WhatsAppReservationForm.tsx`**

```typescript
import { useState, useId } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { WHATSAPP_CONFIG, openWhatsApp } from '@/constants/whatsapp';
import { boutiques, type BoutiqueId } from '@/data/boutiques';
import { Loader2, Send } from 'lucide-react';

// Validation schema
const reservationSchema = z.object({
  fullName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  phone: z.string().min(8, 'Le numéro de téléphone est invalide').regex(/^\d+$/, 'Le numéro doit contenir seulement des chiffres'),
  email: z.string().email('Email invalide').optional().or(z.literal('')),
  boutiqueId: z.string().min(1, 'Veuillez sélectionner une boutique'),
  preferredDate: z.string().optional(),
  message: z.string().optional(),
});

type ReservationFormData = z.infer<typeof reservationSchema>;

interface WhatsAppReservationFormProps {
  onSuccess?: () => void;
  defaultBoutiqueId?: string;
  itemName?: string;
  collectionName?: string;
}

export function WhatsAppReservationForm({
  onSuccess,
  defaultBoutiqueId,
  itemName,
  collectionName,
}: WhatsAppReservationFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const id = useId();

  const form = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      boutiqueId: defaultBoutiqueId || '',
      preferredDate: '',
      message: '',
    },
  });

  const onSubmit = async (data: ReservationFormData) => {
    setIsLoading(true);

    try {
      // Find the boutique info
      const boutique = boutiques.find(b => b.id === data.boutiqueId);
      const whatsappNumber = WHATSAPP_CONFIG.default; // Use default or specific boutique number

      // Build WhatsApp message
      const messageLines = [
        `${WHATSAPP_CONFIG.templates.reservation.emoji} ${WHATSAPP_CONFIG.templates.reservation.title}`,
        '',
        '📋 Informations Client:',
        `Nom: ${data.fullName}`,
        `Téléphone: +${data.phone}`,
        ...(data.email ? [`Email: ${data.email}`] : []),
        '',
        `🏪 Boutique sélectionnée: ${boutique?.name || 'Non spécifiée'}`,
        ...(data.preferredDate ? [`📅 Date souhaitée: ${data.preferredDate}`] : []),
        ...(itemName ? [`💎 Pièce intéressée: ${itemName}`] : []),
        ...(collectionName ? [`📚 Collection: ${collectionName}`] : []),
        ...(data.message ? ['', `📝 Message: ${data.message}`] : []),
        '',
        '---',
        '✨ Message envoyé via Joaillerie Bouakline',
      ];

      const message = messageLines.join('\n');

      // Simulate a small delay for UX
      await new Promise(resolve => setTimeout(resolve, 500));

      // Open WhatsApp with pre-filled message
      openWhatsApp(whatsappNumber, message);

      // Show success toast
      toast({
        title: 'Succès! 🎉',
        description: 'WhatsApp s\'ouvre avec votre message. Envoyez-le directement à notre équipe!',
        duration: 5000,
      });

      // Reset form
      form.reset();
      onSuccess?.();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: 'Une erreur s\'est produite. Veuillez réessayer.',
      });
      console.error('Reservation error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {/* Name Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-name`} className="text-gold font-semibold">
          Nom Complet *
        </Label>
        <Input
          id={`${id}-name`}
          placeholder="Votre nom"
          {...form.register('fullName')}
          disabled={isLoading}
          className="border-gold/30 focus:border-gold"
        />
        {form.formState.errors.fullName && (
          <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>
        )}
      </div>

      {/* Phone Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-phone`} className="text-gold font-semibold">
          Téléphone *
        </Label>
        <Input
          id={`${id}-phone`}
          type="tel"
          placeholder="XX XXX XXX"
          {...form.register('phone')}
          disabled={isLoading}
          className="border-gold/30 focus:border-gold"
        />
        <p className="text-xs text-muted-foreground">
          Entrez sans +216, exemple: 71234567
        </p>
        {form.formState.errors.phone && (
          <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-email`} className="text-gold font-semibold">
          Email (Optionnel)
        </Label>
        <Input
          id={`${id}-email`}
          type="email"
          placeholder="vous@email.com"
          {...form.register('email')}
          disabled={isLoading}
          className="border-gold/30 focus:border-gold"
        />
        {form.formState.errors.email && (
          <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
        )}
      </div>

      {/* Boutique Selection */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-boutique`} className="text-gold font-semibold">
          Sélectionner une Boutique *
        </Label>
        <select
          id={`${id}-boutique`}
          {...form.register('boutiqueId')}
          disabled={isLoading}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <option value="">Choisir une boutique</option>
          {boutiques.map((boutique) => (
            <option key={boutique.id} value={boutique.id}>
              {boutique.name}
            </option>
          ))}
        </select>
        {form.formState.errors.boutiqueId && (
          <p className="text-xs text-destructive">{form.formState.errors.boutiqueId.message}</p>
        )}
      </div>

      {/* Preferred Date */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-date`} className="text-gold font-semibold">
          Date Souhaitée (Optionnel)
        </Label>
        <Input
          id={`${id}-date`}
          type="date"
          {...form.register('preferredDate')}
          disabled={isLoading}
          className="border-gold/30 focus:border-gold"
        />
      </div>

      {/* Message Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-message`} className="text-gold font-semibold">
          Message (Optionnel)
        </Label>
        <Textarea
          id={`${id}-message`}
          placeholder="Décrivez votre demande ou vos préférences..."
          {...form.register('message')}
          disabled={isLoading}
          rows={4}
          className="border-gold/30 focus:border-gold resize-none"
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading || !form.formState.isValid}
        className="w-full bg-gold hover:bg-gold-dark text-noir font-semibold py-6 tracking-luxury uppercase transition-all"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Préparation...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Envoyer via WhatsApp
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground/60 mt-4">
        ✅ Vos informations seront pré-remplies dans WhatsApp
      </p>
    </form>
  );
}
```

---

### Step 3: Create Contact Form Component

**File: `src/components/forms/WhatsAppContactForm.tsx`**

```typescript
import { useState, useId } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { WHATSAPP_CONFIG, openWhatsApp } from '@/constants/whatsapp';
import { Loader2, Send } from 'lucide-react';

// Validation schema
const contactSchema = z.object({
  fullName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  phone: z.string().min(8, 'Le numéro de téléphone est invalide'),
  email: z.string().email('Email invalide'),
  subject: z.string().min(3, 'Le sujet doit contenir au moins 3 caractères'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
});

type ContactFormData = z.infer<typeof contactSchema>;

interface WhatsAppContactFormProps {
  onSuccess?: () => void;
}

export function WhatsAppContactForm({ onSuccess }: WhatsAppContactFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const id = useId();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true);

    try {
      const whatsappNumber = WHATSAPP_CONFIG.default;

      // Build WhatsApp message
      const messageLines = [
        `${WHATSAPP_CONFIG.templates.contact.emoji} ${WHATSAPP_CONFIG.templates.contact.title}`,
        '',
        '👤 Informations:',
        `Nom: ${data.fullName}`,
        `Téléphone: +${data.phone}`,
        `Email: ${data.email}`,
        '',
        `📌 Sujet: ${data.subject}`,
        '',
        `💬 Message:`,
        data.message,
        '',
        '---',
        '✨ Message envoyé via Joaillerie Bouakline',
      ];

      const message = messageLines.join('\n');

      // Simulate a small delay for UX
      await new Promise(resolve => setTimeout(resolve, 500));

      // Open WhatsApp with pre-filled message
      openWhatsApp(whatsappNumber, message);

      // Show success toast
      toast({
        title: 'Message Prêt! 📱',
        description: 'Cliquez sur le bouton d\'envoi dans WhatsApp pour nous contacter.',
        duration: 5000,
      });

      // Reset form
      form.reset();
      onSuccess?.();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: 'Une erreur s\'est produite. Veuillez réessayer.',
      });
      console.error('Contact error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {/* Name Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-name`}>Nom Complet *</Label>
        <Input
          id={`${id}-name`}
          placeholder="Votre nom"
          {...form.register('fullName')}
          disabled={isLoading}
        />
        {form.formState.errors.fullName && (
          <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>
        )}
      </div>

      {/* Phone Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-phone`}>Téléphone *</Label>
        <Input
          id={`${id}-phone`}
          type="tel"
          placeholder="XX XXX XXX"
          {...form.register('phone')}
          disabled={isLoading}
        />
        {form.formState.errors.phone && (
          <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-email`}>Email *</Label>
        <Input
          id={`${id}-email`}
          type="email"
          placeholder="vous@email.com"
          {...form.register('email')}
          disabled={isLoading}
        />
        {form.formState.errors.email && (
          <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
        )}
      </div>

      {/* Subject Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-subject`}>Sujet *</Label>
        <Input
          id={`${id}-subject`}
          placeholder="Sujet de votre message"
          {...form.register('subject')}
          disabled={isLoading}
        />
        {form.formState.errors.subject && (
          <p className="text-xs text-destructive">{form.formState.errors.subject.message}</p>
        )}
      </div>

      {/* Message Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-message`}>Message *</Label>
        <Textarea
          id={`${id}-message`}
          placeholder="Votre message..."
          {...form.register('message')}
          disabled={isLoading}
          rows={5}
          className="resize-none"
        />
        {form.formState.errors.message && (
          <p className="text-xs text-destructive">{form.formState.errors.message.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading || !form.formState.isValid}
        className="w-full bg-gold hover:bg-gold-dark text-noir font-semibold py-6 tracking-luxury uppercase"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Envoi...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Envoyer via WhatsApp
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground/60">
        ✅ Vos informations seront pré-remplies dans WhatsApp
      </p>
    </form>
  );
}
```

---

### Step 4: Create Collection Item Reservation Form

**File: `src/components/forms/WhatsAppItemReservationForm.tsx`**

```typescript
import { useState, useId } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { WHATSAPP_CONFIG, openWhatsApp } from '@/constants/whatsapp';
import { boutiques, type BoutiqueId } from '@/data/boutiques';
import { Loader2, Send } from 'lucide-react';

const itemReservationSchema = z.object({
  fullName: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  phone: z.string().min(8, 'Le numéro de téléphone est invalide'),
  email: z.string().email('Email invalide').optional().or(z.literal('')),
  boutiqueId: z.string().optional(),
  message: z.string().optional(),
});

type ItemReservationFormData = z.infer<typeof itemReservationSchema>;

interface WhatsAppItemReservationFormProps {
  itemName: string;
  collectionName: string;
  itemImage?: string;
  onSuccess?: () => void;
  availableBoutiqueIds?: BoutiqueId[];
}

export function WhatsAppItemReservationForm({
  itemName,
  collectionName,
  itemImage,
  onSuccess,
  availableBoutiqueIds,
}: WhatsAppItemReservationFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const id = useId();

  const form = useForm<ItemReservationFormData>({
    resolver: zodResolver(itemReservationSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      boutiqueId: '',
      message: '',
    },
  });

  const availableBoutiques = availableBoutiqueIds
    ? boutiques.filter(b => availableBoutiqueIds.includes(b.id as BoutiqueId))
    : boutiques;

  const onSubmit = async (data: ItemReservationFormData) => {
    setIsLoading(true);

    try {
      const whatsappNumber = WHATSAPP_CONFIG.default;
      const selectedBoutique = data.boutiqueId
        ? boutiques.find(b => b.id === data.boutiqueId)
        : null;

      // Build WhatsApp message
      const messageLines = [
        `${WHATSAPP_CONFIG.templates.collection.emoji} ${WHATSAPP_CONFIG.templates.collection.title}`,
        '',
        '📋 Informations Client:',
        `Nom: ${data.fullName}`,
        `Téléphone: +${data.phone}`,
        ...(data.email ? [`Email: ${data.email}`] : []),
        '',
        '💎 Pièce Intéressée:',
        `Collection: ${collectionName}`,
        `Pièce: ${itemName}`,
        ...(selectedBoutique ? [`Boutique Sélectionnée: ${selectedBoutique.name}`] : []),
        ...(data.message ? ['', `📝 Message: ${data.message}`] : []),
        '',
        '---',
        '✨ Message envoyé via Joaillerie Bouakline',
      ];

      const message = messageLines.join('\n');

      await new Promise(resolve => setTimeout(resolve, 500));

      openWhatsApp(whatsappNumber, message);

      toast({
        title: 'Message Prêt! 📱',
        description: `Réservation pour "${itemName}" prête à envoyer.`,
        duration: 5000,
      });

      form.reset();
      onSuccess?.();
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: 'Une erreur s\'est produite. Veuillez réessayer.',
      });
      console.error('Item reservation error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {/* Item Preview */}
      {itemImage && (
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <div className="text-3xl">{itemImage}</div>
          <div>
            <p className="font-semibold">{itemName}</p>
            <p className="text-xs text-muted-foreground">{collectionName}</p>
          </div>
        </div>
      )}

      {/* Name Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-name`}>Nom Complet *</Label>
        <Input
          id={`${id}-name`}
          placeholder="Votre nom"
          {...form.register('fullName')}
          disabled={isLoading}
        />
        {form.formState.errors.fullName && (
          <p className="text-xs text-destructive">{form.formState.errors.fullName.message}</p>
        )}
      </div>

      {/* Phone Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-phone`}>Téléphone *</Label>
        <Input
          id={`${id}-phone`}
          type="tel"
          placeholder="XX XXX XXX"
          {...form.register('phone')}
          disabled={isLoading}
        />
        {form.formState.errors.phone && (
          <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
        )}
      </div>

      {/* Email Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-email`}>Email (Optionnel)</Label>
        <Input
          id={`${id}-email`}
          type="email"
          placeholder="vous@email.com"
          {...form.register('email')}
          disabled={isLoading}
        />
        {form.formState.errors.email && (
          <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
        )}
      </div>

      {/* Boutique Selection */}
      {availableBoutiques.length > 0 && (
        <div className="space-y-2">
          <Label htmlFor={`${id}-boutique`}>Boutique (Optionnel)</Label>
          <select
            id={`${id}-boutique`}
            {...form.register('boutiqueId')}
            disabled={isLoading}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="">Boutique non spécifiée</option>
            {availableBoutiques.map((boutique) => (
              <option key={boutique.id} value={boutique.id}>
                {boutique.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Message Field */}
      <div className="space-y-2">
        <Label htmlFor={`${id}-message`}>Message (Optionnel)</Label>
        <Textarea
          id={`${id}-message`}
          placeholder="Précisions sur vos préférences..."
          {...form.register('message')}
          disabled={isLoading}
          rows={4}
          className="resize-none"
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={isLoading}
        className="w-full bg-gold hover:bg-gold-dark text-noir font-semibold py-6 tracking-luxury uppercase"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Préparation...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Réserver cette Pièce
          </>
        )}
      </Button>

      <p className="text-center text-xs text-muted-foreground/60">
        ✅ Vos informations seront pré-remplies dans WhatsApp
      </p>
    </form>
  );
}
```

---

## 🎯 How to Use These Forms

### 1. Reservation Form (in ContactSection)

```typescript
import { WhatsAppReservationForm } from '@/components/forms/WhatsAppReservationForm';

export function ContactSection() {
  return (
    <section id="contact">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact info on left */}
        <div>{/* ... contact details ... */}</div>
        
        {/* Reservation form on right */}
        <WhatsAppReservationForm
          itemName={undefined}
          collectionName={undefined}
        />
      </div>
    </section>
  );
}
```

### 2. Contact Form (standalone page or modal)

```typescript
import { WhatsAppContactForm } from '@/components/forms/WhatsAppContactForm';

export function ContactPage() {
  return (
    <div className="max-w-md mx-auto p-6">
      <h1>Nous Contacter</h1>
      <WhatsAppContactForm />
    </div>
  );
}
```

### 3. Item Reservation (on collection item cards)

```typescript
import { WhatsAppItemReservationForm } from '@/components/forms/WhatsAppItemReservationForm';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function ItemCard({ item, collection }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button onClick={() => setIsOpen(true)}>
        Réserver cette Pièce
      </button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Réserver "{item.name}"</DialogTitle>
          </DialogHeader>
          <WhatsAppItemReservationForm
            itemName={item.name}
            collectionName={collection.name}
            onSuccess={() => setIsOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
```

---

## 📱 WhatsApp Message Format

When a client submits the form, they'll see this formatted message in WhatsApp:

```
📅 Réservation de Rendez-vous

📋 Informations Client:
Nom: Ahmed Bouakline
Téléphone: +216 71 123 456
Email: ahmed@example.com

🏪 Boutique sélectionnée: Joaillerie Bouakline - Centre Urbain Nord
📅 Date souhaitée: 2024-03-15
💎 Pièce intéressée: Bague Étoile de Tunis
📚 Collection: Bagues

📝 Message: J'aimerais voir cette bague, j'adore le design.

---
✨ Message envoyé via Joaillerie Bouakline
```

---

## 🔧 Configuration Steps

### 1. Update WhatsApp Numbers

Edit `src/constants/whatsapp.ts` and replace the phone numbers:

```typescript
export const WHATSAPP_CONFIG = {
  boutiques: {
    centre_urbain_nord: {
      phone: "21671123456", // ← Replace with your real number
    },
    rue_lac_victoria: {
      phone: "21671654321", // ← Replace with your real number
    },
  },
  default: "21671123456", // ← Replace with your real number
};
```

**How to get WhatsApp number:**
- Use your boutique's WhatsApp number
- Format: Country code + number (no +)
- Tunisia: 216
- Example: 21671123456

### 2. Create Constants File

Create `src/constants/whatsapp.ts` with the code above.

### 3. Import and Use Components

```typescript
import { WhatsAppReservationForm } from '@/components/forms/WhatsAppReservationForm';
import { WhatsAppContactForm } from '@/components/forms/WhatsAppContactForm';
import { WhatsAppItemReservationForm } from '@/components/forms/WhatsAppItemReservationForm';
```

---

## ✨ Features

✅ **Form Validation** - Zod validation for all fields  
✅ **Error Messages** - Clear feedback on validation errors  
✅ **Loading States** - Beautiful loading animation  
✅ **Pre-filled WhatsApp** - Message automatically formatted  
✅ **Responsive** - Works on all devices  
✅ **Accessible** - ARIA labels and semantic HTML  
✅ **French UI** - All text in French  
✅ **Multiple Forms** - Reservation, contact, item reservation  

---

## 🎨 Styling

All forms use your existing color scheme:
- Gold buttons (`bg-gold` / `hover:bg-gold-dark`)
- Gold input borders
- Luxury font families
- Professional spacing

---

## 📊 Message Flow

```
1. User fills form
   ↓
2. Frontend validates with Zod
   ↓
3. Build formatted message with data
   ↓
4. Generate WhatsApp link with message
   ↓
5. Open WhatsApp with pre-filled message
   ↓
6. User sees message and clicks Send
   ↓
7. Message arrives at boutique WhatsApp
```

---

## 🔐 Data Handling

**Important:** These forms do NOT store data on your server.

- Form data exists ONLY in the browser memory
- When user submits, it goes directly to WhatsApp
- You receive messages in WhatsApp directly
- No database storage (optional: add later if you want)

**If you want to also store submissions in database:**
See "ADVANCED: Add Supabase Storage" section below.

---

## 🚀 Advanced: Add Supabase Storage (Optional)

If you want to ALSO store submissions in Supabase while sending to WhatsApp:

**Step 1: Create a hook**

```typescript
// src/hooks/useWhatsAppSubmission.ts
import { supabase } from '@/integrations/supabase/client';

export const useWhatsAppSubmission = () => {
  const saveReservation = async (data: any) => {
    const { error } = await supabase
      .from('whatsapp_submissions')
      .insert([{
        type: 'reservation',
        data: data,
        created_at: new Date(),
      }]);
    
    if (error) throw error;
  };

  return { saveReservation };
};
```

**Step 2: Use in form**

```typescript
const { saveReservation } = useWhatsAppSubmission();

const onSubmit = async (data) => {
  // Save to Supabase
  await saveReservation(data);
  
  // Open WhatsApp
  openWhatsApp(whatsappNumber, message);
};
```

---

## 🐛 Troubleshooting

**Problem:** WhatsApp doesn't open  
**Solution:** Make sure you have WhatsApp installed or check if you're on desktop (may need WhatsApp Web)

**Problem:** Message is empty  
**Solution:** Check that the phone number is correct format (no +, just digits)

**Problem:** Form validation fails  
**Solution:** Check error messages - phone number must be 8+ digits

**Problem:** Message appears cut off  
**Solution:** WhatsApp has no message length limit, but very long messages may scroll

---

## 📝 Customization

### Change Message Format

Edit the `messageLines` array in the form:

```typescript
const messageLines = [
  '🎉 Ceci est mon formulaire personnalisé',
  `Nom: ${data.fullName}`,
  // Add more lines as needed
];
```

### Add More Form Fields

Edit the schema and form:

```typescript
const schema = z.object({
  // ... existing fields
  newField: z.string().min(1), // Add this
});

// In JSX:
<Input
  {...form.register('newField')}
  placeholder="New field"
/>
```

### Change Button Colors

Edit the Button className:

```typescript
<Button className="bg-[your-color] hover:bg-[your-color-dark]">
```

---

## ✅ Checklist

Before launching:

- [ ] Create `src/constants/whatsapp.ts`
- [ ] Update WhatsApp phone numbers
- [ ] Create form component files
- [ ] Import forms into your pages
- [ ] Test form submission
- [ ] Test WhatsApp message format
- [ ] Check validation works
- [ ] Test on mobile device
- [ ] Deploy!

---

## 🎉 You're Done!

Your form system is:
✨ Professional  
✨ User-friendly  
✨ Fully validated  
✨ WhatsApp-integrated  
✨ Production-ready  

**Go ahead and implement! 🚀**
