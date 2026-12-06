"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const SERVICES = ["Full Service", "Interim Service", "MOT And Service", "Brakes And Discs", "Diagnostics", "Air Conditioning"];
const DAYS = ["Weekday Morning", "Weekday Afternoon", "Saturday Morning"];

export default function BookingBlock() {
  const [service, setService] = React.useState(SERVICES[0]);
  const [day, setDay] = React.useState(DAYS[0]);

  return (
    <section className="w-full bg-background px-6 py-16 text-foreground sm:py-20">
      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-start gap-10 md:grid-cols-2 md:gap-14">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">Book Your Car In</h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Tell us what the car needs and when suits. We will call back the same day with a price and a slot.
          </p>
          <dl className="mt-8 flex flex-col gap-2.5">
            {[
              ["Courtesy Car", "Free with any service booked a week ahead."],
              ["Collection", "We collect within four miles of the workshop."],
              ["No Surprises", "Nothing gets fixed until you have agreed it."],
            ].map(([term, detail]) => (
              <div key={term} className="flex items-start gap-3 rounded-xl bg-card p-4 shadow-sm ring-1 ring-foreground/[0.06]">
                <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                <div className="min-w-0">
                  <dt className="text-sm font-medium">{term}</dt>
                  <dd className="mt-0.5 text-sm text-pretty text-muted-foreground">{detail}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-5 rounded-xl border border-border bg-card p-6">
          <Field label="What It Needs">
            <Select value={service} onValueChange={setService}>
              <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {SERVICES.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
              </SelectContent>
            </Select>
          </Field>

          <div className="grid gap-1.5">
            <Label>When Suits</Label>
            <RadioGroup value={day} onValueChange={setDay} className="mt-1 flex flex-col gap-2.5">
              {DAYS.map((option) => (
                <label key={option} className="flex items-center gap-2.5 text-sm">
                  <RadioGroupItem value={option} className="size-4" />
                  {option}
                </label>
              ))}
            </RadioGroup>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Registration"><Input placeholder="AB12 CDE" required /></Field>
            <Field label="Phone"><Input type="tel" placeholder="07700 900123" required /></Field>
          </div>

          <Field label="Anything We Should Know">
            <Textarea rows={4} placeholder="Noise from the front left when braking." />
          </Field>

          <Button type="submit" className="w-full">Request A Slot</Button>
        </form>
      </div>
    </section>
  );
}
