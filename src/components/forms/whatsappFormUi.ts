export const WHATSAPP_FORM_UI = {
  fieldWrapper: "space-y-2",
  input:
    "border-[#b8860b]/35 bg-background/95 transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#b8860b] focus-visible:ring-offset-0",
  select:
    "flex h-10 w-full rounded-md border border-[#b8860b]/35 bg-background/95 px-3 py-2 text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b8860b] focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50",
  errorText: "text-xs text-red-600",
  submitButton:
    "w-full bg-[#b8860b] text-white tracking-luxury uppercase transition-all duration-300 hover:bg-[#9c7309] hover:shadow-md",
  loadingIcon: "mr-2 h-4 w-4 animate-spin",
  actionIcon: "mr-2 h-4 w-4",
} as const;

export const WHATSAPP_FORM_MESSAGES = {
  loading: "Préparation...",
  success: {
    title: "WhatsApp prêt",
    description: "Votre message est pré-rempli dans WhatsApp.",
    className:
      "border border-[#b8860b]/45 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-100",
  },
  error: {
    variant: "destructive" as const,
    title: "Erreur",
    description: "Impossible d'ouvrir WhatsApp. Veuillez réessayer.",
  },
} as const;
