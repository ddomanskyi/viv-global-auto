"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { SECTION_IDS } from "@/lib/constants";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validators/contactForm";
import { cn } from "@/lib/utils";

const CONTACT_TITLE = "Залишити заявку";
const CONTACT_INTRO =
  "Ваш шлях до ідеального авто починається тут. Ми зателефонуємо вам для детальної консультації.";
const SUBMIT_LABEL = "Надіслати запит";

const CONTACT_INFO = [
  {
    label: "Телефон",
    value: "+38 (067) 000 00 00",
    icon: Phone,
  },
  {
    label: "Email",
    value: "info@viv-auto.com",
    icon: Mail,
  },
];

function handleSubmitPlaceholder(data: ContactFormValues) {
  console.log("Contact form submitted:", data);
}

export function ContactSection() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  return (
    <Section id={SECTION_IDS.contact} className="graphite-gradient">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="mb-6 text-center text-4xl font-bold text-white md:text-left">
              {CONTACT_TITLE}
            </h2>
            <p className="mb-12 text-center text-lg text-[var(--text-muted)] opacity-60 md:text-left">
              {CONTACT_INTRO}
            </p>
            <div className="space-y-8">
              {CONTACT_INFO.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="group flex items-center gap-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/5 bg-white/5 transition-colors group-hover:border-[var(--accent-blue)]/30">
                    <Icon className="text-lg text-white/40 transition-colors group-hover:text-[var(--accent-blue)]" aria-hidden />
                  </div>
                  <div>
                    <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-[var(--text-muted)] opacity-50">
                      {label}
                    </div>
                    <div className="text-lg font-bold text-white">{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-white/5 bg-white/5 p-10 backdrop-blur-lg">
            <form
              onSubmit={handleSubmit(handleSubmitPlaceholder)}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Input
                  placeholder="Ваше ім'я"
                  {...register("name")}
                  aria-invalid={!!errors.name}
                  className="rounded-lg border-white/5 bg-[var(--surface-container-low)] px-6 py-4 placeholder:text-[#444] focus:ring-1 focus:ring-white/20"
                />
                <Input
                  type="tel"
                  placeholder="Номер телефону"
                  {...register("phone")}
                  aria-invalid={!!errors.phone}
                  className="rounded-lg border-white/5 bg-[var(--surface-container-low)] px-6 py-4 placeholder:text-[#444] focus:ring-1 focus:ring-white/20"
                />
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Input
                  placeholder="Яке авто цікавить?"
                  {...register("carInterest")}
                  className="rounded-lg border-white/5 bg-[var(--surface-container-low)] px-6 py-4 placeholder:text-[#444] focus:ring-1 focus:ring-white/20"
                />
                <Input
                  placeholder="Бюджет ($)"
                  {...register("budget")}
                  className="rounded-lg border-white/5 bg-[var(--surface-container-low)] px-6 py-4 placeholder:text-[#444] focus:ring-1 focus:ring-white/20"
                />
              </div>
              <Textarea
                placeholder="Ваш коментар"
                rows={4}
                {...register("comment")}
                className="rounded-lg border-white/5 bg-[var(--surface-container-low)] px-6 py-4 placeholder:text-[#444] focus:ring-1 focus:ring-white/20"
              />
              {errors.name && (
                <p className="text-sm text-[var(--accent-blue)]">
                  {errors.name.message}
                </p>
              )}
              {errors.phone && (
                <p className="text-sm text-[var(--accent-blue)]">
                  {errors.phone.message}
                </p>
              )}
              <Button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "w-full py-5 text-[10px] font-bold uppercase tracking-widest btn-glow",
                  "bg-white text-black hover:bg-[var(--accent-blue)] hover:text-white"
                )}
              >
                {SUBMIT_LABEL}
              </Button>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
