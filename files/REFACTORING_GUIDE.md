# 🔧 Refactoring Guide - Step by Step

## How to Reorganize Your Project

### Step 1: Create New Folder Structure

Run these commands in your project root:

```bash
# Create new folder structure
mkdir -p src/components/{sections,navigation,forms,shared}
mkdir -p src/pages/{home,collections,about,contact}
mkdir -p src/services/supabase
mkdir -p src/types
mkdir -p src/constants
mkdir -p src/contexts
mkdir -p src/config
mkdir -p src/styles
```

### Step 2: Move & Reorganize Components

```bash
# Navigation components
mv src/components/Navbar.tsx src/components/navigation/
mv src/components/Footer.tsx src/components/navigation/
mv src/components/NavLink.tsx src/components/navigation/

# Section components
mv src/components/HeroSection.tsx src/components/sections/
mv src/components/CollectionsSection.tsx src/components/sections/
mv src/components/SignaturesSection.tsx src/components/sections/
mv src/components/MaisonSection.tsx src/components/sections/
mv src/components/ContactSection.tsx src/components/sections/

# Shared components
mv src/components/BrandLogo.tsx src/components/shared/
mv src/components/WhatsAppBookingDialog.tsx src/components/forms/

# Pages
mv src/pages/Index.tsx src/pages/home/HomePage.tsx
mv src/pages/CollectionPage.tsx src/pages/collections/CollectionDetailPage.tsx
mv src/pages/NotFound.tsx src/pages/404/NotFoundPage.tsx
```

### Step 3: Create Index Files for Easier Imports

```typescript
// src/components/sections/index.ts
export { default as HeroSection } from './HeroSection';
export { default as CollectionsSection } from './CollectionsSection';
export { default as SignaturesSection } from './SignaturesSection';
export { default as MaisonSection } from './MaisonSection';
export { default as ContactSection } from './ContactSection';

// src/components/navigation/index.ts
export { default as Navbar } from './Navbar';
export { default as Footer } from './Footer';

// src/components/shared/index.ts
export { default as BrandLogo } from './BrandLogo';
export { default as ErrorBoundary } from './ErrorBoundary';
export { default as LoadingSpinner } from './LoadingSpinner';

// src/components/index.ts
export * from './sections';
export * from './navigation';
export * from './shared';
```

### Step 4: Create Services Layer

```typescript
// src/services/supabase/index.ts
export * from './client';
export * from './collections.service';
export * from './reservations.service';
export * from './contacts.service';
```

### Step 5: Update Imports in Components

**Before:**
```typescript
import HeroSection from "@/components/HeroSection";
import Footer from "@/components/Footer";
```

**After:**
```typescript
import { HeroSection, Footer } from "@/components/sections";
import { Navbar, Footer } from "@/components/navigation";
// Or simply:
import { HeroSection, Navbar, Footer } from "@/components";
```

### Step 6: Move Data to Constants

```bash
mv src/data/collections.ts src/constants/collections.ts
mv src/data/boutiques.ts src/constants/boutiques.ts
rm -rf src/data
```

Update imports:
```typescript
// Before:
import { collections } from "@/data/collections";

// After:
import { collections } from "@/constants/collections";
```

---

## Key Files to Create

### 1. Custom Hooks

**File: `src/hooks/useCollections.ts`**
```typescript
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { collections as staticCollections } from '@/constants/collections';

export const useCollections = () => {
  const [data, setData] = useState(staticCollections);
  
  // TODO: Replace with Supabase query when ready
  // return useQuery({
  //   queryKey: ['collections'],
  //   queryFn: fetchCollectionsFromSupabase,
  // });
  
  return {
    data,
    isLoading: false,
    error: null,
  };
};

export const useCollectionBySlug = (slug: string) => {
  const { data: collections } = useCollections();
  return collections.find(c => c.slug === slug);
};
```

**File: `src/hooks/useReservations.ts`**
```typescript
import { useMutation } from '@tanstack/react-query';
import { createReservation } from '@/services/supabase/reservations.service';
import type { Reservation } from '@/types/domain';

export const useCreateReservation = () => {
  return useMutation({
    mutationFn: (data: Omit<Reservation, 'id' | 'createdAt'>) =>
      createReservation(data),
  });
};
```

**File: `src/hooks/index.ts`**
```typescript
export { useCollections, useCollectionBySlug } from './useCollections';
export { useCreateReservation } from './useReservations';
export { useMobile } from './use-mobile';
export { useToast } from './use-toast';
```

### 2. Services Layer

**File: `src/services/supabase/reservations.service.ts`**
```typescript
import { supabase } from '@/integrations/supabase/client';
import type { Reservation } from '@/types/domain';

export const createReservation = async (
  data: Omit<Reservation, 'id' | 'createdAt'>
): Promise<Reservation> => {
  const { data: result, error } = await supabase
    .from('reservations')
    .insert([data])
    .select()
    .single();

  if (error) throw error;
  return result;
};

export const getReservations = async () => {
  const { data, error } = await supabase
    .from('reservations')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};

export const updateReservation = async (
  id: string,
  updates: Partial<Reservation>
) => {
  const { data, error } = await supabase
    .from('reservations')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data;
};
```

**File: `src/services/supabase/contacts.service.ts`**
```typescript
import { supabase } from '@/integrations/supabase/client';
import type { Contact } from '@/types/domain';

export const createContact = async (
  data: Omit<Contact, 'id' | 'createdAt'>
): Promise<Contact> => {
  const { data: result, error } = await supabase
    .from('contacts')
    .insert([data])
    .select()
    .single();

  if (error) throw error;
  return result;
};

export const getContacts = async () => {
  const { data, error } = await supabase
    .from('contacts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
};
```

### 3. Validation Schemas

**File: `src/lib/validation.ts`**
```typescript
import { z } from 'zod';

export const reservationSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  phone: z.string().min(8, 'Numéro de téléphone invalide'),
  date: z.string().refine(
    (date) => new Date(date) > new Date(),
    'La date doit être dans le futur'
  ),
  time: z.string(),
  message: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Email invalide'),
  subject: z.string().min(3, 'Le sujet doit contenir au moins 3 caractères'),
  message: z.string().min(10, 'Le message doit contenir au moins 10 caractères'),
});

export type ReservationData = z.infer<typeof reservationSchema>;
export type ContactData = z.infer<typeof contactSchema>;
```

### 4. Domain Types

**File: `src/types/domain.ts`**
```typescript
export interface JewelryItem {
  id: string;
  name: string;
  description: string;
  image: string;
  price?: string;
  boutiques?: string[];
}

export interface Collection {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  description: string;
  items: JewelryItem[];
}

export interface Reservation {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  message?: string;
  status?: 'pending' | 'confirmed' | 'cancelled';
  createdAt: Date;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status?: 'new' | 'read' | 'responded';
  createdAt: Date;
}

export interface Boutique {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  hours: string;
  latitude?: number;
  longitude?: number;
}
```

### 5. Updated App.tsx

**File: `src/App.tsx`**
```typescript
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "@/pages/home/HomePage";
import { CollectionDetailPage } from "@/pages/collections/CollectionDetailPage";
import { NotFoundPage } from "@/pages/404/NotFoundPage";
import { ErrorBoundary } from "@/components/shared/ErrorBoundary";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/collection/:slug" element={<CollectionDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
```

---

## Migration Checklist

- [ ] Create new folder structure
- [ ] Move components to new locations
- [ ] Create index.ts files for exports
- [ ] Create hooks (useCollections, useReservations, etc.)
- [ ] Create services layer for Supabase
- [ ] Create validation schemas (Zod)
- [ ] Create domain types
- [ ] Update all import statements
- [ ] Update App.tsx and routing
- [ ] Create shared components (ErrorBoundary, LoadingSpinner)
- [ ] Update package.json scripts if needed
- [ ] Test that everything still works
- [ ] Commit changes to git

---

## Before & After Examples

### Import Statements

**Before:**
```typescript
import HeroSection from "@/components/HeroSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import BrandLogo from "@/components/BrandLogo";
```

**After:**
```typescript
import { HeroSection, ContactSection } from "@/components/sections";
import { Navbar, Footer } from "@/components/navigation";
import { BrandLogo } from "@/components/shared";
// Or even simpler:
import { HeroSection, ContactSection, Navbar, Footer, BrandLogo } from "@/components";
```

### Component Usage in Forms

**Before:**
```typescript
<button onClick={() => /* manual validation */}>
  Reserve
</button>
```

**After:**
```typescript
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { reservationSchema, type ReservationData } from "@/lib/validation";
import { useCreateReservation } from "@/hooks";

export function ReservationForm() {
  const form = useForm<ReservationData>({
    resolver: zodResolver(reservationSchema),
  });
  
  const { mutate: createReservation, isPending } = useCreateReservation();
  
  const onSubmit = (data: ReservationData) => {
    createReservation(data, {
      onSuccess: () => {
        form.reset();
        // Show success toast
      },
    });
  };
  
  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      {/* Form fields */}
      <button disabled={isPending}>
        {isPending ? 'Submitting...' : 'Reserve'}
      </button>
    </form>
  );
}
```

---

## Troubleshooting

**Import errors after refactoring?**
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear Vite cache: `rm -rf .vite` and restart dev server

**TypeScript errors?**
- Ensure all exports in index.ts files are correct
- Check that paths in tsconfig.json are correct

**Module not found?**
- Use `@/` path aliases consistently
- Check that index.ts files export everything needed

---

## Next: Feature Implementation

Once refactored, you'll be ready to implement:

1. **Reservation System** - Full form with Supabase storage
2. **Contact Form** - Email notifications
3. **Product Pages** - Dynamic collection details
4. **Admin Dashboard** - Manage reservations and contacts
5. **Authentication** - User accounts (optional)

Would you like me to help implement any of these next?
