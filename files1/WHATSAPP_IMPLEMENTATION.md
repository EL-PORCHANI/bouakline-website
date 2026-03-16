# 🚀 WhatsApp Form System - Quick Implementation Guide

> Follow these exact steps to implement the WhatsApp form system

---

## ⚡ 5-Minute Quick Start

### Step 1: Create WhatsApp Configuration File

Create a new file: **`src/constants/whatsapp.ts`**

```typescript
// WhatsApp configuration for all forms
export const WHATSAPP_CONFIG = {
  // Your boutique WhatsApp numbers
  boutiques: {
    centre_urbain_nord: {
      name: "Joaillerie Bouakline - Centre Urbain Nord",
      phone: "21671123456", // ← REPLACE WITH YOUR ACTUAL NUMBER
      address: "Centre Urbain Nord, Tunis",
    },
    rue_lac_victoria: {
      name: "Joaillerie Bouakline - Rue Lac Victoria",
      phone: "21671654321", // ← REPLACE WITH YOUR ACTUAL NUMBER
      address: "Rue Lac Victoria, Tunis",
    },
  },

  // Default boutique for general inquiries
  default: "21671123456", // ← REPLACE WITH YOUR MAIN NUMBER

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
 */
export const buildWhatsAppLink = (phoneNumber: string, message: string): string => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

/**
 * Open WhatsApp with message
 */
export const openWhatsApp = (phoneNumber: string, message: string): void => {
  const link = buildWhatsAppLink(phoneNumber, message);
  window.open(link, "_blank", "noopener,noreferrer");
};
```

**⚠️ IMPORTANT:** Replace `21671123456` and `21671654321` with your actual WhatsApp numbers!

---

### Step 2: Create Reservation Form Component

Create: **`src/components/forms/WhatsAppReservationForm.tsx`**

Copy the entire code from WHATSAPP_FORM_SYSTEM.md section "Step 2: Create Reservation Form Component"

---

### Step 3: Create Contact Form Component

Create: **`src/components/forms/WhatsAppContactForm.tsx`**

Copy the entire code from WHATSAPP_FORM_SYSTEM.md section "Step 3: Create Contact Form Component"

---

### Step 4: Create Item Reservation Form Component

Create: **`src/components/forms/WhatsAppItemReservationForm.tsx`**

Copy the entire code from WHATSAPP_FORM_SYSTEM.md section "Step 4: Create Collection Item Reservation Form"

---

### Step 5: Update Your Pages to Use the Forms

#### Update ContactSection

Replace your current `src/components/ContactSection.tsx` with:

```typescript
import { WhatsAppReservationForm } from '@/components/forms/WhatsAppReservationForm';

const ContactSection = () => {
  return (
    <section id="contact" className="py-20 bg-background relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-16">
          <p className="text-xs tracking-luxury text-gold uppercase mb-4">Nous contacter</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-4">
            Votre Excellence Exclusive
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Réservez un rendez-vous privé pour découvrir nos collections dans l'intimité de notre boutique.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="text-2xl">📍</div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Adresse</h3>
                <p className="text-muted-foreground text-sm">
                  123 Rue de l'Élégance<br />
                  Tunis, Tunisie 1000
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-2xl">📱</div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Téléphone</h3>
                <p className="text-muted-foreground text-sm">+216 71 123 456</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-2xl">✉️</div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Email</h3>
                <p className="text-muted-foreground text-sm">contact@bouakline.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="text-2xl">🕐</div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">Horaires</h3>
                <p className="text-muted-foreground text-sm">
                  Lundi - Samedi: 10h - 19h<br />
                  Dimanche: Fermé
                </p>
              </div>
            </div>
          </div>

          {/* Reservation Form */}
          <div className="bg-card rounded-lg p-8 border border-border/50">
            <h3 className="font-serif text-2xl font-light text-foreground mb-6">
              Réserver un Rendez-vous
            </h3>
            <WhatsAppReservationForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
```

---

## 📝 Testing Steps

### Test 1: Test Reservation Form

1. Go to your website
2. Scroll to "Nous Contacter" section
3. Fill in the form:
   - Name: "Test Client"
   - Phone: "71123456"
   - Select a boutique
4. Click "Envoyer via WhatsApp"
5. WhatsApp should open with a message
6. Check that all your information is in the message

**Expected message format:**
```
📅 Réservation de Rendez-vous

📋 Informations Client:
Nom: Test Client
Téléphone: +71123456
🏪 Boutique sélectionnée: [Your boutique]
---
✨ Message envoyé via Joaillerie Bouakline
```

### Test 2: Test Validation

1. Try submitting empty form → Should show error
2. Try entering invalid phone → Should show error
3. Try entering invalid email → Should show error
4. All errors should be in red text below the field

### Test 3: Test on Mobile

1. Open your website on a phone
2. Fill the form
3. Click "Envoyer via WhatsApp"
4. Should open WhatsApp app directly

---

## 🎯 Implementation Checklist

- [ ] Create `src/constants/whatsapp.ts` file
- [ ] Update WhatsApp phone numbers in config
- [ ] Create `src/components/forms/WhatsAppReservationForm.tsx`
- [ ] Create `src/components/forms/WhatsAppContactForm.tsx`
- [ ] Create `src/components/forms/WhatsAppItemReservationForm.tsx`
- [ ] Update `src/components/ContactSection.tsx` to use new form
- [ ] Test form submission locally
- [ ] Test WhatsApp message appears
- [ ] Test form validation
- [ ] Test on mobile device
- [ ] Deploy to production

---

## 🔍 Troubleshooting

### WhatsApp doesn't open

**Problem:** Clicking the button does nothing

**Solutions:**
1. Check you have WhatsApp installed (web or app)
2. Check browser console for errors (F12 → Console tab)
3. Verify the phone number is correct format (no + sign, just digits)
4. Try on a different browser

### Form errors appear

**Problem:** Red error messages showing

**Solutions:**
1. Check field requirements:
   - Name: at least 2 characters
   - Phone: at least 8 digits
   - Email: must be valid email format
2. Fill in all required fields (marked with *)
3. Try submitting again

### Message format is wrong

**Problem:** WhatsApp message missing information

**Solutions:**
1. Check that form fields are filled correctly
2. Look at the `messageLines` array in the form code
3. Verify field names match the Zod schema

---

## 🎨 Customization Examples

### Change Button Color

In the form file, find this line:
```typescript
className="w-full bg-gold hover:bg-gold-dark text-noir font-semibold..."
```

Change to:
```typescript
className="w-full bg-charcoal hover:bg-noir text-gold font-semibold..."
```

### Add a New Field to the Form

1. Add to the Zod schema:
```typescript
const reservationSchema = z.object({
  // ... existing fields
  favoriteColor: z.string().optional(),
});
```

2. Add to JSX:
```typescript
<div className="space-y-2">
  <Label htmlFor={`${id}-color`}>Couleur Préférée</Label>
  <Input
    id={`${id}-color`}
    placeholder="Votre couleur préférée"
    {...form.register('favoriteColor')}
  />
</div>
```

3. Add to message:
```typescript
const messageLines = [
  // ... existing lines
  ...(data.favoriteColor ? [`Couleur Préférée: ${data.favoriteColor}`] : []),
];
```

### Change Message Format

Edit the `messageLines` array in any form:

```typescript
const messageLines = [
  `🎉 Welcome to Joaillerie Bouakline!`,  // Change this
  '',
  '📋 Your Information:',  // And this
  `Name: ${data.fullName}`,
  // Add or remove lines as needed
];
```

---

## 📱 WhatsApp Best Practices

### Phone Number Format
- Include country code (216 for Tunisia)
- No special characters (no +, -, spaces)
- Example: `21671123456`

### Message Length
- WhatsApp has no length limit
- Try to keep under 4096 characters
- Use line breaks (\n) for readability

### Testing
- Always test with a real phone number
- Send a test message to yourself first
- Verify message appears correctly in WhatsApp

---

## 🚀 Going Live

### Before Deployment

1. **Update WhatsApp Numbers**
   - Make sure all numbers are correct in `whatsapp.ts`
   - Test with your actual boutique number

2. **Test All Forms**
   - Test reservation form
   - Test contact form
   - Test on mobile
   - Test validation errors

3. **Update Contact Information**
   - Update address, hours, phone in ContactSection
   - Make sure all info is current

4. **Deploy**
   ```bash
   npm run build
   # Upload to your hosting provider
   ```

### After Deployment

1. Test form on live site
2. Verify WhatsApp messages arrive
3. Monitor for any errors in console
4. Respond to first client messages!

---

## 💡 Pro Tips

1. **Test Before Going Live**
   - Fill form and send yourself a test message
   - Make sure everything looks good in WhatsApp

2. **Keep Phone Number Updated**
   - If you change WhatsApp number, update `whatsapp.ts`
   - Make sure all team members have the new number

3. **Respond Quickly**
   - Set up WhatsApp notifications
   - Have team ready to respond to inquiries

4. **Add WhatsApp to Other Pages**
   - You can add any of the three forms to any page
   - Use the forms for different purposes:
     - Reservation form: Appointments
     - Contact form: General inquiries
     - Item form: Specific jewelry pieces

---

## 🎯 Next Steps

### Option 1: Just Use WhatsApp (Recommended for Now)
✅ Implement what's in this guide  
✅ Receive messages in WhatsApp  
✅ Respond directly to clients  

### Option 2: Also Store in Database (Later)
1. Set up Supabase tables
2. Create a hook to save submissions
3. Add database saving to forms
4. See "ADVANCED: Add Supabase Storage" in WHATSAPP_FORM_SYSTEM.md

### Option 3: Send Email Notifications (Even Later)
1. Set up a backend function
2. Send email when form is submitted
3. Integrate with your email service

---

## ❓ FAQ

**Q: Do I need to set up a database?**
A: No! WhatsApp only. Database is optional (can add later).

**Q: What if someone submits while I'm offline?**
A: Messages go to your WhatsApp chat. You'll see them when you come back online.

**Q: Can I add more boutiques?**
A: Yes! Edit the `WHATSAPP_CONFIG` object in `whatsapp.ts`.

**Q: Can I use a different messaging app?**
A: Yes! The code is flexible. You can modify it for Telegram, etc.

**Q: Does this work on desktop?**
A: Yes, but requires WhatsApp Web. Best on mobile.

**Q: Can I customize the form fields?**
A: Yes! Edit the Zod schema and form JSX.

**Q: Is the client data secure?**
A: Data goes directly to your WhatsApp. Not stored on servers.

---

## 🎉 You're Ready!

Everything is set up. Now you can:

1. ✅ Copy the code files
2. ✅ Update your WhatsApp number
3. ✅ Test the forms
4. ✅ Deploy
5. ✅ Start receiving client messages on WhatsApp!

**Questions? Review WHATSAPP_FORM_SYSTEM.md for detailed explanations.** 🚀

---

*Last Updated: March 8, 2026*
