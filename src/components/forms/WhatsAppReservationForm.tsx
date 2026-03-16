import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { PremiumButton } from "@/components/shared/PremiumButton";
import { PremiumFormInput } from "@/components/shared/PremiumFormInput";
import { useToast } from "@/hooks/use-toast";
import { boutiques, boutiqueById, type BoutiqueId } from "@/data/boutiques";
import {
  whatsappReservationSchema,
  type WhatsAppReservationData,
} from "@/lib/validation";
import {
  WHATSAPP_CONFIG,
  getWhatsAppPhoneForBoutique,
  openWhatsApp,
} from "@/constants/whatsapp";
import { WHATSAPP_FORM_MESSAGES, WHATSAPP_FORM_UI } from "./whatsappFormUi";

interface WhatsAppReservationFormProps {
  onSuccess?: () => void;
  defaultBoutiqueId?: BoutiqueId;
  itemName?: string;
  collectionName?: string;
}

const formLabelClass =
  "mb-2 block text-xs font-light uppercase tracking-ultra text-gold-rich";

const textareaClass =
  "flex min-h-[110px] w-full rounded-md border border-gold-rich/20 bg-charcoal-light/50 px-3 py-2 text-sm text-ivory placeholder-platinum/40 transition-all duration-300 ease-out focus:border-gold-rich focus:outline-none focus:ring-1 focus:ring-gold-rich/30 disabled:cursor-not-allowed disabled:opacity-60";

const selectClass =
  "flex h-10 w-full rounded-md border border-gold-rich/20 bg-charcoal-light/50 px-3 py-2 text-sm text-ivory transition-all duration-300 ease-out focus:border-gold-rich focus:outline-none focus:ring-1 focus:ring-gold-rich/30 disabled:cursor-not-allowed disabled:opacity-60";

export function WhatsAppReservationForm({
  onSuccess,
  defaultBoutiqueId,
  itemName,
  collectionName,
}: WhatsAppReservationFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const id = useId();

  const form = useForm<WhatsAppReservationData>({
    resolver: zodResolver(whatsappReservationSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      boutiqueId: defaultBoutiqueId ?? "",
      preferredDate: "",
      message: "",
    },
  });

  const onSubmit = async (data: WhatsAppReservationData) => {
    setIsLoading(true);

    try {
      const selectedBoutique = boutiqueById[data.boutiqueId as BoutiqueId];
      const phoneNumber = getWhatsAppPhoneForBoutique(data.boutiqueId as BoutiqueId);

      const lines = [
        WHATSAPP_CONFIG.templates.reservation.title,
        "",
        "Informations client:",
        `Nom: ${data.fullName}`,
        `Téléphone: ${data.phone}`,
        ...(data.email ? [`Email: ${data.email}`] : []),
        "",
        `Boutique: ${selectedBoutique?.name ?? data.boutiqueId}`,
        ...(data.preferredDate ? [`Date souhaitée: ${data.preferredDate}`] : []),
        ...(itemName ? [`Pièce: ${itemName}`] : []),
        ...(collectionName ? [`Collection: ${collectionName}`] : []),
        ...(data.message ? ["", `Message: ${data.message}`] : []),
      ];

      await new Promise((resolve) => setTimeout(resolve, 250));
      openWhatsApp(phoneNumber, lines.join("\n"));

      toast(WHATSAPP_FORM_MESSAGES.success);

      form.reset();
      onSuccess?.();
    } catch (error) {
      console.error("Échec de l'ouverture de WhatsApp :", error);
      toast(WHATSAPP_FORM_MESSAGES.error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <PremiumFormInput
          label="Nom complet *"
          placeholder="Votre nom"
          disabled={isLoading}
          {...form.register("fullName")}
        />
        {form.formState.errors.fullName && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.fullName.message}</p>
        )}
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <PremiumFormInput
          label="Téléphone *"
          type="tel"
          placeholder="+216 XX XXX XXX"
          disabled={isLoading}
          {...form.register("phone")}
        />
        {form.formState.errors.phone && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.phone.message}</p>
        )}
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <PremiumFormInput
          label="Email (optionnel)"
          type="email"
          placeholder="vous@email.com"
          disabled={isLoading}
          {...form.register("email")}
        />
        {form.formState.errors.email && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.email.message}</p>
        )}
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <label htmlFor={`${id}-boutique`} className={formLabelClass}>
          Boutique *
        </label>
        <select
          id={`${id}-boutique`}
          disabled={isLoading}
          {...form.register("boutiqueId")}
          className={selectClass}
        >
          <option value="">Choisir une boutique</option>
          {boutiques.map((boutique) => (
            <option key={boutique.id} value={boutique.id}>
              {boutique.name}
            </option>
          ))}
        </select>
        {form.formState.errors.boutiqueId && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.boutiqueId.message}</p>
        )}
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <PremiumFormInput
          label="Date souhaitée (optionnel)"
          id={`${id}-date`}
          type="date"
          disabled={isLoading}
          {...form.register("preferredDate")}
        />
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <label htmlFor={`${id}-message`} className={formLabelClass}>
          Message (optionnel)
        </label>
        <Textarea
          id={`${id}-message`}
          rows={4}
          placeholder="Précisez votre demande..."
          disabled={isLoading}
          className={textareaClass}
          {...form.register("message")}
        />
      </div>

      <PremiumButton
        type="submit"
        disabled={isLoading || !form.formState.isValid}
        className="w-full justify-center"
      >
        {isLoading ? (
          <>
            <Loader2 className={WHATSAPP_FORM_UI.loadingIcon} />
            {WHATSAPP_FORM_MESSAGES.loading}
          </>
        ) : (
          <>
            <Send className={WHATSAPP_FORM_UI.actionIcon} />
            Envoyer via WhatsApp
          </>
        )}
      </PremiumButton>
    </form>
  );
}
