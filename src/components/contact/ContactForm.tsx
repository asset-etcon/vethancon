"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2, Mail, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FadeInSection } from "@/components/ui/motion";
import { siteConfig } from "@/lib/data/site";

const projectTypes = [
  "Web Application",
  "Mobile Application",
  "SaaS Product",
  "Fintech",
  "UI/UX Design",
  "API / Integration",
  "Technology Consulting",
  "Other",
] as const;

const projectTypeSchema = z.union(
  projectTypes.map((t) => z.literal(t)) as [z.ZodLiteral<(typeof projectTypes)[number]>, ...z.ZodLiteral<(typeof projectTypes)[number]>[]],
  { error: "Please select a project type." }
);

const contactSchema = z.object({
  fullName: z
    .string()
    .min(2, "Please enter your full name.")
    .max(120, "Name is too long."),
  company: z
    .string()
    .max(120, "Company name is too long.")
    .optional()
    .or(z.literal("")),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().optional().or(z.literal("")),
  projectType: projectTypeSchema,
  projectDescription: z
    .string()
    .min(10, "Please tell us a bit more about your project (at least 10 characters).")
    .max(2000, "Project description is too long (max 2000 characters)."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const defaultValues: ContactFormValues = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  projectType: undefined as unknown as ContactFormValues["projectType"],
  projectDescription: "",
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
  });

  async function onSubmit() {
    // Frontend-only submission for now.
    // When an API/email service is ready, POST `values` to the backend here.
    await new Promise((resolve) => setTimeout(resolve, 900));
    setSubmitted(true);
    reset(defaultValues);
  }

  if (submitted) {
    return (
      <FadeInSection className="flex h-full min-h-[28rem] flex-col items-center justify-center rounded-3xl border border-slate-100 bg-white p-10 text-center shadow-sm">
        <span className="flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="size-8" />
        </span>
        <h2 className="mt-6 text-2xl font-bold tracking-tight text-navy">
          Message sent. Thank you.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
          We&apos;ve received your project inquiry and will get back to you shortly.
          For a faster response, email us directly at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-semibold text-blue hover:text-cyan"
          >
            {siteConfig.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-full border border-slate-200 px-6 text-sm font-semibold text-navy transition-colors hover:border-blue/30 hover:text-blue"
        >
          Send another inquiry
        </button>
      </FadeInSection>
    );
  }

  return (
    <FadeInSection className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-navy/5 sm:p-10">
      <h2 className="text-xl font-bold tracking-tight text-navy">
        Project Inquiry
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Tell us about your project and we&apos;ll get back to you within 1–2
        business days.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-8 grid gap-6 sm:grid-cols-2"
      >
        <div className="space-y-2">
          <Label htmlFor="fullName">
            Full Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="John Doe"
            aria-invalid={!!errors.fullName}
            {...register("fullName")}
            className="h-11 px-3.5 text-sm"
          />
          {errors.fullName && (
            <p className="text-xs text-red-600" role="alert">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Company Ltd."
            {...register("company")}
            className="h-11 px-3.5 text-sm"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">
            Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            {...register("email")}
            className="h-11 px-3.5 text-sm"
          />
          {errors.email && (
            <p className="text-xs text-red-600" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+234 ..."
            {...register("phone")}
            className="h-11 px-3.5 text-sm"
          />
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="projectType">
            Project Type <span className="text-red-500">*</span>
          </Label>
          <Controller
            control={control}
            name="projectType"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="projectType"
                  className="h-11 w-full px-3.5 text-sm"
                >
                  <SelectValue placeholder="Select a project type" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.projectType && (
            <p className="text-xs text-red-600" role="alert">
              {errors.projectType.message}
            </p>
          )}
        </div>

        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="projectDescription">
            Project Description <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="projectDescription"
            placeholder="Tell us about your project, the problem you're solving and your goals."
            rows={5}
            aria-invalid={!!errors.projectDescription}
            {...register("projectDescription")}
            className="min-h-32 px-3.5 py-3 text-sm"
          />
          {errors.projectDescription && (
            <p className="text-xs text-red-600" role="alert">
              {errors.projectDescription.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue to-cyan px-7 text-sm font-semibold text-white shadow-lg shadow-blue/25 transition-all hover:shadow-xl hover:shadow-cyan/30 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? "Sending…" : "Send Inquiry"}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </form>

      <div className="mt-8 flex flex-col gap-3 border-t border-slate-100 pt-6 text-sm text-muted sm:flex-row sm:items-center sm:gap-6">
        <a
          href={`mailto:${siteConfig.email}`}
          className="flex items-center gap-2 transition-colors hover:text-blue"
        >
          <Mail className="size-4 text-blue" />
          {siteConfig.email}
        </a>
        <span className="flex items-center gap-2">
          <MapPin className="size-4 text-blue" />
          {siteConfig.location}
        </span>
      </div>
    </FadeInSection>
  );
}