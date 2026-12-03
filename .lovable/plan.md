# Guided WhatsApp Quote Form

## Build
- Replace the all-at-once booking form with a five-step flow that asks for one detail at a time: name, phone, service, preferred date, and optional project details.
- Add clear progress, back/continue controls, per-step validation, and keep the final WhatsApp draft prefilled without storing submissions.
- Adjust the form styles for the guided layout and add focused tests for the step flow and preserved WhatsApp quote behavior.

## Technical details
- Reuse the existing React Hook Form schema, UI controls, and WhatsApp URL helper; keep the change in the current form component, its styles, and relevant tests.
