import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  bookingRequestSchema,
  bookingServices,
  createBookingWhatsAppUrl,
  getBookingMinimumDate,
  type BookingRequest,
} from "@/lib/booking";

const quoteSteps = [
  { field: "name", label: "YOUR NAME", question: "What should we call you?" },
  { field: "phone", label: "PHONE NUMBER", question: "What number can we reach you on?" },
  { field: "service", label: "TYPE OF WORK", question: "What do you need help with?" },
  { field: "preferredDate", label: "PREFERRED DATE", question: "When would you like to get started?" },
  { field: "details", label: "PROJECT DETAILS", question: "Anything else we should know?" },
] as const satisfies readonly { field: keyof BookingRequest; label: string; question: string }[];

export function BookingForm() {
  const [step, setStep] = useState(0);
  const [notice, setNotice] = useState("");
  const {
    control,
    formState: { errors },
    handleSubmit,
    register,
    trigger,
  } = useForm<BookingRequest>({
    resolver: zodResolver(bookingRequestSchema),
    defaultValues: { name: "", phone: "", preferredDate: "", details: "" },
  });
  const currentStep = quoteSteps[step];

  if (!currentStep) return null;

  const lastStep = quoteSteps.length - 1;

  const advanceStep = async () => {
    const isCurrentStepValid = await trigger(currentStep.field);
    if (isCurrentStepValid && step < lastStep) setStep((current) => current + 1);
  };

  const submitBooking = (values: BookingRequest) => {
    const checkedBooking = bookingRequestSchema.safeParse(values);
    if (!checkedBooking.success) return;

    const whatsappWindow = window.open(createBookingWhatsAppUrl(checkedBooking.data), "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
    } else {
      window.location.assign(createBookingWhatsAppUrl(checkedBooking.data));
    }
    setNotice("Your quote request is ready in WhatsApp. Review it there and press send.");
  };

  return (
    <form
      className="booking-form"
      noValidate
      onSubmit={step === lastStep ? handleSubmit(submitBooking) : (event) => {
        event.preventDefault();
        void advanceStep();
      }}
    >
      <div
        className="quote-progress"
        role="progressbar"
        aria-label="Quote request progress"
        aria-valuemin={1}
        aria-valuemax={quoteSteps.length}
        aria-valuenow={step + 1}
        aria-valuetext={`Question ${step + 1} of ${quoteSteps.length}`}
      >
        <div className="quote-progress-copy">
          <span className="quote-progress-count">Question {step + 1} of {quoteSteps.length}</span>
          <span className="quote-progress-label">{currentStep.label}</span>
        </div>
        <div className="quote-progress-track" aria-hidden="true">
          <span className="quote-progress-fill" data-step={step + 1} />
        </div>
      </div>

      <div className="quote-question" key={currentStep.field}>
        <p className="quote-question-title" aria-live="polite">{currentStep.question}</p>

        {step === 0 && (
          <div className="booking-field">
            <Label htmlFor="booking-name">Your name</Label>
            <Input
              id="booking-name"
              autoComplete="name"
              maxLength={100}
              placeholder="Name and surname"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "booking-name-error" : undefined}
              {...register("name")}
            />
            {errors.name && <p className="booking-error" id="booking-name-error">{errors.name.message}</p>}
          </div>
        )}

        {step === 1 && (
          <div className="booking-field">
            <Label htmlFor="booking-phone">Phone number</Label>
            <Input
              id="booking-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              maxLength={25}
              placeholder="e.g. 076 123 4567"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "booking-phone-error" : undefined}
              {...register("phone")}
            />
            {errors.phone && <p className="booking-error" id="booking-phone-error">{errors.phone.message}</p>}
          </div>
        )}

        {step === 2 && (
          <div className="booking-field">
            <Label htmlFor="booking-service">Service</Label>
            <Controller
              control={control}
              name="service"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="booking-service"
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={errors.service ? "booking-service-error" : undefined}
                  >
                    <SelectValue placeholder="Choose a service" />
                  </SelectTrigger>
                  <SelectContent>
                    {bookingServices.map((service) => <SelectItem key={service} value={service}>{service}</SelectItem>)}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.service && <p className="booking-error" id="booking-service-error">{errors.service.message}</p>}
          </div>
        )}

        {step === 3 && (
          <div className="booking-field">
            <Label htmlFor="booking-date">Preferred date</Label>
            <Input
              id="booking-date"
              type="date"
              min={getBookingMinimumDate()}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={errors.preferredDate ? "booking-date-error" : undefined}
              {...register("preferredDate")}
            />
            {errors.preferredDate && <p className="booking-error" id="booking-date-error">{errors.preferredDate.message}</p>}
          </div>
        )}

        {step === 4 && (
          <div className="booking-field">
            <Label htmlFor="booking-details">Project details <span>(optional)</span></Label>
            <Textarea
              id="booking-details"
              maxLength={1000}
              placeholder="Tell us a little about the work you have in mind."
              aria-invalid={Boolean(errors.details)}
              aria-describedby={errors.details ? "booking-details-error" : undefined}
              {...register("details")}
            />
            <p className="quote-optional-note">You can skip this question.</p>
            {errors.details && <p className="booking-error" id="booking-details-error">{errors.details.message}</p>}
          </div>
        )}
      </div>

      <div className="quote-step-actions">
        {step > 0 ? (
          <Button type="button" variant="outline" size="lg" onClick={() => setStep((current) => Math.max(0, current - 1))}>
            <ArrowLeft aria-hidden="true" /> Back
          </Button>
        ) : <span aria-hidden="true" />}
        {step < lastStep ? (
          <Button type="button" size="lg" onClick={() => void advanceStep()}>
            Next <ArrowRight aria-hidden="true" />
          </Button>
        ) : (
          <Button type="submit" size="lg">Continue in WhatsApp <ArrowUpRight aria-hidden="true" /></Button>
        )}
      </div>
      {notice && <p className="booking-notice" role="status">{notice}</p>}
    </form>
  );
}