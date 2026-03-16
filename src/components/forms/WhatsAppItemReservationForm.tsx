import { useId, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { boutiqueById, boutiques, type BoutiqueId } from "@/data/boutiques";
import {
  whatsappItemReservationSchema,
  type WhatsAppItemReservationData,
} from "@/lib/validation";
import {
  WHATSAPP_CONFIG,
  getWhatsAppPhoneForBoutique,
  openWhatsApp,
} from "@/constants/whatsapp";
import { WHATSAPP_FORM_MESSAGES, WHATSAPP_FORM_UI } from "./whatsappFormUi";

interface WhatsAppItemReservationFormProps {
  itemName: string;
  collectionName: string;
  availableBoutiqueIds?: BoutiqueId[];
  onSuccess?: () => void;
}

export function WhatsAppItemReservationForm({
  itemName,
  collectionName,
  availableBoutiqueIds,
  onSuccess,
}: WhatsAppItemReservationFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const id = useId();

  const availableBoutiques = useMemo(() => {
    if (!availableBoutiqueIds || availableBoutiqueIds.length === 0) {
      return boutiques;
    }
    return availableBoutiqueIds.map((boutiqueId) => boutiqueById[boutiqueId]);
  }, [availableBoutiqueIds]);

  const form = useForm<WhatsAppItemReservationData>({
    resolver: zodResolver(whatsappItemReservationSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      boutiqueId: "",
      message: "",
    },
  });

  const onSubmit = async (data: WhatsAppItemReservationData) => {
    setIsLoading(true);

    try {
      const selectedBoutique = data.boutiqueId
        ? boutiqueById[data.boutiqueId as BoutiqueId]
        : null;
      const phoneNumber = getWhatsAppPhoneForBoutique(data.boutiqueId as BoutiqueId);

      const lines = [
        WHATSAPP_CONFIG.templates.collection.title,
        "",
        "Informations client:",
        `Nom: ${data.fullName}`,
        `Téléphone: ${data.phone}`,
        ...(data.email ? [`Email: ${data.email}`] : []),
        "",
        `Collection: ${collectionName}`,
        `Pièce: ${itemName}`,
        ...(selectedBoutique ? [`Boutique: ${selectedBoutique.name}`] : []),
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
      <div className="rounded-md border border-[#b8860b]/30 bg-[#b8860b]/5 p-3">
        <p className="text-[11px] tracking-luxury uppercase text-primary/80">Pièce sélectionnée</p>
        <p className="font-serif text-lg text-foreground">{itemName}</p>
        <p className="text-xs text-muted-foreground">{collectionName}</p>
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <Label htmlFor={`${id}-name`}>Nom complet *</Label>
        <Input
          id={`${id}-name`}
          placeholder="Votre nom"
          disabled={isLoading}
          className={WHATSAPP_FORM_UI.input}
          {...form.register("fullName")}
        />
        {form.formState.errors.fullName && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.fullName.message}</p>
        )}
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <Label htmlFor={`${id}-phone`}>Téléphone *</Label>
        <Input
          id={`${id}-phone`}
          type="tel"
          placeholder="+216 XX XXX XXX"
          disabled={isLoading}
          className={WHATSAPP_FORM_UI.input}
          {...form.register("phone")}
        />
        {form.formState.errors.phone && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.phone.message}</p>
        )}
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <Label htmlFor={`${id}-email`}>Email (optionnel)</Label>
        <Input
          id={`${id}-email`}
          type="email"
          placeholder="vous@email.com"
          disabled={isLoading}
          className={WHATSAPP_FORM_UI.input}
          {...form.register("email")}
        />
        {form.formState.errors.email && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.email.message}</p>
        )}
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <Label htmlFor={`${id}-boutique`}>Boutique (optionnel)</Label>
        <select
          id={`${id}-boutique`}
          disabled={isLoading}
          {...form.register("boutiqueId")}
          className={WHATSAPP_FORM_UI.select}
        >
          <option value="">Choisir une boutique (optionnel)</option>
          {availableBoutiques.map((boutique) => (
            <option key={boutique.id} value={boutique.id}>
              {boutique.name}
            </option>
          ))}
        </select>
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <Label htmlFor={`${id}-message`}>Message (optionnel)</Label>
        <Textarea
          id={`${id}-message`}
          rows={4}
          placeholder="Précisez votre demande..."
          disabled={isLoading}
          className={WHATSAPP_FORM_UI.input}
          {...form.register("message")}
        />
      </div>

      <Button
        type="submit"
        disabled={isLoading || !form.formState.isValid}
        className={WHATSAPP_FORM_UI.submitButton}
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
      </Button>
    </form>
  );
}
