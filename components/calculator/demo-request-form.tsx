"use client";

import { useRef, useState, type FormEvent } from "react";
import { calculatorPricing } from "@/data/calculator-pricing";
import type { CalculatorCopy } from "@/data/calculator-copy";
import type { ServiceSummary } from "@/data/services";
import {
  contactMethods,
  validateDemoRequest,
  type ContactMethod,
  type DemoRequestErrors,
  type DemoRequestField,
  type DemoRequestValues,
} from "@/lib/demo-request-validation";
import type { CalculatorSelection } from "@/lib/calculator";

type DemoRequestFormProps = {
  services: ServiceSummary[];
  selection: CalculatorSelection;
  vehicleLabel: string;
  copy: CalculatorCopy;
  onServiceChange: (service: CalculatorSelection["service"]) => void;
};

type EditableFields = {
  name: string;
  phone: string;
  vehicleOverride: string | null;
  comment: string;
  contactMethod: ContactMethod;
};

const initialFields: EditableFields = {
  name: "",
  phone: "",
  vehicleOverride: null,
  comment: "",
  contactMethod: "phone",
};

export function DemoRequestForm({
  services,
  selection,
  vehicleLabel,
  copy,
  onServiceChange,
}: DemoRequestFormProps) {
  const [fields, setFields] = useState<EditableFields>(initialFields);
  const [errors, setErrors] = useState<DemoRequestErrors>({});
  const [status, setStatus] = useState<"idle" | "checking" | "checked">("idle");
  const fieldRefs = useRef(new Map<DemoRequestField, HTMLElement>());
  const vehicleValue = fields.vehicleOverride ?? vehicleLabel;

  const messageFor = (field: DemoRequestField) => {
    const code = errors[field];
    return code ? copy.errors[code] : undefined;
  };

  const updateField = <K extends keyof EditableFields>(
    field: K,
    value: EditableFields[K],
  ) => {
    setFields((current) => ({ ...current, [field]: value }));
    setStatus("idle");
    setErrors({});
  };

  const updateContactMethod = (method: ContactMethod) => {
    setFields((current) => ({ ...current, contactMethod: method }));
    setErrors((current) => {
      if (!current.contactMethod) return current;
      const next = { ...current };
      delete next.contactMethod;
      return next;
    });
    setStatus("idle");
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "checking") return;

    const values: DemoRequestValues = {
      name: fields.name,
      phone: fields.phone,
      service: selection.service,
      vehicle: vehicleValue,
      comment: fields.comment,
      contactMethod: fields.contactMethod,
    };
    const nextErrors = validateDemoRequest(values);
    setErrors(nextErrors);

    const fieldOrder: DemoRequestField[] = [
      "name",
      "phone",
      "service",
      "vehicle",
      "comment",
      "contactMethod",
    ];
    const firstInvalidField = fieldOrder.find((field) => nextErrors[field]);
    if (firstInvalidField) {
      setStatus("idle");
      window.requestAnimationFrame(() => {
        fieldRefs.current.get(firstInvalidField)?.focus();
      });
      return;
    }

    setStatus("checking");
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, calculatorPricing.demoCheckDurationMs);
    });
    setFields(initialFields);
    setErrors({});
    setStatus("checked");
  }

  const nameError = messageFor("name");
  const phoneError = messageFor("phone");
  const serviceError = messageFor("service");
  const vehicleError = messageFor("vehicle");
  const commentError = messageFor("comment");
  const contactMethodError = messageFor("contactMethod");

  return (
    <section className="calculator-request" aria-labelledby="calculator-form-title">
      <div className="calculator-request__heading">
        <p className="home-eyebrow">{copy.formHeading}</p>
        <h2 className="home-heading" id="calculator-form-title">
          {copy.formIntroduction}
        </h2>
      </div>

      <p className="calculator-request__notice" role="note">
        {copy.formNotice}
      </p>

      <form
        className="calculator-form"
        id="demo-request-form"
        noValidate
        autoComplete="off"
        onSubmit={handleSubmit}
      >
        <div className="calculator-form__fields">
          <div className="calculator-form__field">
            <label htmlFor="demo-name">{copy.fields.name}</label>
            <input
              autoComplete="off"
              id="demo-name"
              maxLength={80}
              required
              aria-invalid={Boolean(nameError)}
              aria-describedby={nameError ? "demo-name-error" : undefined}
              ref={(element) => {
                if (element) fieldRefs.current.set("name", element);
                else fieldRefs.current.delete("name");
              }}
              value={fields.name}
              onChange={(event) => updateField("name", event.currentTarget.value)}
            />
            {nameError && (
              <span className="calculator-form__error" id="demo-name-error">
                {nameError}
              </span>
            )}
          </div>

          <div className="calculator-form__field">
            <label htmlFor="demo-phone">{copy.fields.phone}</label>
            <input
              autoComplete="off"
              id="demo-phone"
              inputMode="tel"
              maxLength={24}
              required
              type="tel"
              aria-invalid={Boolean(phoneError)}
              aria-describedby={phoneError ? "demo-phone-error" : "demo-phone-help"}
              ref={(element) => {
                if (element) fieldRefs.current.set("phone", element);
                else fieldRefs.current.delete("phone");
              }}
              value={fields.phone}
              onChange={(event) => updateField("phone", event.currentTarget.value)}
            />
            <span className="calculator-form__help" id="demo-phone-help">
              {copy.fieldHelp.phone}
            </span>
            {phoneError && (
              <span className="calculator-form__error" id="demo-phone-error">
                {phoneError}
              </span>
            )}
          </div>

          <div className="calculator-form__field">
            <label htmlFor="demo-service">{copy.fields.service}</label>
            <select
              id="demo-service"
              required
              aria-invalid={Boolean(serviceError)}
              aria-describedby={serviceError ? "demo-service-error" : undefined}
              ref={(element) => {
                if (element) fieldRefs.current.set("service", element);
                else fieldRefs.current.delete("service");
              }}
              value={selection.service}
              onChange={(event) => {
                const selected = services.find(
                  (service) => service.slug === event.currentTarget.value,
                );
                if (selected) onServiceChange(selected.slug);
              }}
            >
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title}
                </option>
              ))}
            </select>
            {serviceError && (
              <span className="calculator-form__error" id="demo-service-error">
                {serviceError}
              </span>
            )}
          </div>

          <div className="calculator-form__field">
            <label htmlFor="demo-vehicle">{copy.fields.vehicle}</label>
            <input
              autoComplete="off"
              id="demo-vehicle"
              maxLength={100}
              required
              aria-invalid={Boolean(vehicleError)}
              aria-describedby={vehicleError ? "demo-vehicle-error" : "demo-vehicle-help"}
              ref={(element) => {
                if (element) fieldRefs.current.set("vehicle", element);
                else fieldRefs.current.delete("vehicle");
              }}
              value={vehicleValue}
              onChange={(event) =>
                updateField("vehicleOverride", event.currentTarget.value)
              }
            />
            <span className="calculator-form__help" id="demo-vehicle-help">
              {copy.fieldHelp.vehicle}
            </span>
            {vehicleError && (
              <span className="calculator-form__error" id="demo-vehicle-error">
                {vehicleError}
              </span>
            )}
          </div>

          <div className="calculator-form__field calculator-form__field--wide">
            <label htmlFor="demo-comment">{copy.fields.comment}</label>
            <textarea
              autoComplete="off"
              id="demo-comment"
              maxLength={500}
              rows={4}
              aria-invalid={Boolean(commentError)}
              aria-describedby={commentError ? "demo-comment-error" : "demo-comment-help"}
              ref={(element) => {
                if (element) fieldRefs.current.set("comment", element);
                else fieldRefs.current.delete("comment");
              }}
              value={fields.comment}
              onChange={(event) => updateField("comment", event.currentTarget.value)}
            />
            <span className="calculator-form__help" id="demo-comment-help">
              {copy.fieldHelp.comment}
            </span>
            {commentError && (
              <span className="calculator-form__error" id="demo-comment-error">
                {commentError}
              </span>
            )}
          </div>

          <fieldset
            className="calculator-form__field calculator-form__field--wide calculator-form__contact"
            aria-describedby={contactMethodError ? "demo-contact-error" : undefined}
          >
            <legend>{copy.fields.contactMethod}</legend>
            <div className="calculator-form__contact-options">
              {contactMethods.map((method) => (
                <label className="calculator-contact-choice" key={method}>
                  <input
                    checked={fields.contactMethod === method}
                    name="demo-contact-method"
                    required
                    type="radio"
                    value={method}
                    aria-describedby={contactMethodError ? "demo-contact-error" : undefined}
                    ref={
                      method === contactMethods[0]
                        ? (element) => {
                            if (element) fieldRefs.current.set("contactMethod", element);
                            else fieldRefs.current.delete("contactMethod");
                          }
                        : undefined
                    }
                    onChange={() => updateContactMethod(method)}
                  />
                  <span>{copy.contactMethods[method]}</span>
                </label>
              ))}
            </div>
            {contactMethodError && (
              <span className="calculator-form__error" id="demo-contact-error">
                {contactMethodError}
              </span>
            )}
          </fieldset>
        </div>

        {Object.keys(errors).length > 0 && (
          <p className="calculator-form__summary-error" role="alert">
            {copy.invalidSummary}
          </p>
        )}

        <div className="calculator-form__actions">
          <button
            className="home-button home-button--lime"
            disabled={status === "checking"}
            type="submit"
          >
            {status === "checking" ? copy.checking : copy.submit}
            <span aria-hidden="true">↗</span>
          </button>
          <p className="calculator-form__status" role="status" aria-live="polite" aria-atomic="true">
            {status === "checking"
              ? copy.checkingAnnouncement
              : status === "checked"
                ? copy.checked
                : ""}
          </p>
        </div>
      </form>
    </section>
  );
}
