import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { PremiumButton } from "@/components/shared/PremiumButton";
import { PremiumFormInput } from "@/components/shared/PremiumFormInput";
import { useToast } from "@/hooks/use-toast";
import { type WhatsAppContactData, whatsappContactSchema } from "@/lib/validation";
import { WHATSAPP_CONFIG, openWhatsApp } from "@/constants/whatsapp";
import { WHATSAPP_FORM_MESSAGES, WHATSAPP_FORM_UI } from "./whatsappFormUi";

interface WhatsAppContactFormProps {
  onSuccess?: () => void;
}

const formLabelClass =
  "mb-2 block text-xs font-light uppercase tracking-ultra text-gold-rich";

const textareaClass =
  "flex min-h-[120px] w-full rounded-md border border-gold-rich/20 bg-charcoal-light/50 px-3 py-2 text-sm text-ivory placeholder-platinum/40 transition-all duration-300 ease-out focus:border-gold-rich focus:outline-none focus:ring-1 focus:ring-gold-rich/30 disabled:cursor-not-allowed disabled:opacity-60";

export function WhatsAppContactForm({ onSuccess }: WhatsAppContactFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const id = useId();

  const form = useForm<WhatsAppContactData>({
    resolver: zodResolver(whatsappContactSchema),
    mode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: WhatsAppContactData) => {
    setIsLoading(true);

    try {
      const lines = [
        WHATSAPP_CONFIG.templates.contact.title,
        "",
        "Informations:",
        `Nom: ${data.fullName}`,
        `Téléphone: ${data.phone}`,
        `Email: ${data.email}`,
        "",
        `Sujet: ${data.subject}`,
        "",
        "Message:",
        data.message,
      ];

      await new Promise((resolve) => setTimeout(resolve, 250));
      openWhatsApp(WHATSAPP_CONFIG.defaultPhone, lines.join("\n"));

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
          label="Email *"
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
        <PremiumFormInput
          label="Sujet *"
          placeholder="Sujet de votre message"
          disabled={isLoading}
          {...form.register("subject")}
        />
        {form.formState.errors.subject && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.subject.message}</p>
        )}
      </div>

      <div className={WHATSAPP_FORM_UI.fieldWrapper}>
        <label htmlFor={`${id}-message`} className={formLabelClass}>
          Message *
        </label>
        <Textarea
          id={`${id}-message`}
          rows={5}
          placeholder="Votre message..."
          disabled={isLoading}
          className={textareaClass}
          {...form.register("message")}
        />
        {form.formState.errors.message && (
          <p className={WHATSAPP_FORM_UI.errorText}>{form.formState.errors.message.message}</p>
        )}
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
