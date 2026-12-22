
"use client";

import { useState, FormEvent } from "react";
import { usePathname } from "next/navigation";

const PHONE = "541162721696";

export default function ContactForm() {
  const pathname = usePathname();
  const isEnglish = pathname.startsWith("/en");

  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [eventType, setEventType] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState("");
  const [experience, setExperience] = useState<string[]>([]);
  const [quantity, setQuantity] = useState("");
  const [comments, setComments] = useState("");
  const [error, setError] = useState("");

  const eventOptions = isEnglish
    ? ["Wedding", "Birthday", "Corporate event", "Private party", "Other"]
    : ["Casamiento", "Cumpleaños", "Evento corporativo", "Fiesta privada", "Otro"];

  const guestOptions = isEnglish
    ? ["1–30", "31–50", "51–100", "101–150", "151–200", "201–300", "More than 300"]
    : ["1 a 30", "31 a 50", "51 a 100", "101 a 150", "151 a 200", "201 a 300", "Más de 300"];

  const experienceOptions = isEnglish
    ? ["Solo dancer", "More than one dancer", "Live Arabic orchestra", "Arabic percussionist", "Full artistic production"]
    : ["Odalisca solista", "Más de una odalisca", "Orquesta árabe en vivo", "Percusionista árabe (derbakista)", "Producción artística integral"];

  const inputClass =
    "w-full rounded-2xl border border-white/10 bg-zinc-900 px-5 py-4 text-white placeholder:text-zinc-500 outline-none transition focus:border-amber-400";

  const labelClass = "mb-3 block text-sm font-medium text-white";

  const optionClass =
    "rounded-full border border-amber-400/40 px-4 py-3 text-sm text-white transition hover:bg-amber-400/10";

  function toggleExperience(option: string) {
    setExperience((current) =>
      current.includes(option)
        ? current.filter((item) => item !== option)
        : [...current, option]
    );
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (
      !name.trim() ||
      !whatsapp.trim() ||
      !eventType ||
      !date ||
      !location.trim() ||
      !guests ||
      experience.length === 0
    ) {
      setError(
        isEnglish
          ? "Please complete all required fields and select at least one artistic proposal."
          : "Completá todos los campos obligatorios y seleccioná al menos una propuesta artística."
      );
      return;
    }

    const message = isEnglish
      ? `NEW PROPOSAL REQUEST — ODALISCAS EVENTOS

CONTACT DETAILS
Name: ${name}
WhatsApp: ${whatsapp}
Email: ${email || "Not provided"}

EVENT DETAILS
Event type: ${eventType}
Date: ${date}
Location / Venue: ${location}
Guests: ${guests}

ARTISTIC PROPOSAL
${experience.join(", ")}
Number of dancers: ${quantity || "Not specified"}

Additional comments:
${comments || "None"}

I would like to receive a personalized proposal. Thank you!`
      : `✨ NUEVA SOLICITUD DE PROPUESTA — ODALISCAS EVENTOS ✨

DATOS DE CONTACTO
Nombre: ${name}
WhatsApp: ${whatsapp}
Email: ${email || "No informado"}

DATOS DEL EVENTO
Tipo de evento: ${eventType}
Fecha: ${date}
Ubicación / Salón: ${location}
Cantidad de invitados: ${guests}

PROPUESTA ARTÍSTICA
${experience.join(", ")}
Cantidad de bailarinas: ${quantity || "No especificada"}

COMENTARIOS ADICIONALES
${comments || "Sin comentarios"}

Quisiera recibir una propuesta personalizada. ¡Muchas gracias!`;

    const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 space-y-6 md:mt-14"
    >
      <div>
        <h3 className="mb-5 text-lg font-medium text-white">
          {isEnglish ? "Contact details" : "Datos de contacto"}
        </h3>

        <div className="space-y-3">
          <input
            className={inputClass}
            placeholder={isEnglish ? "Full name *" : "Nombre y apellido *"}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="tel"
            className={inputClass}
            placeholder={isEnglish ? "WhatsApp number *" : "Número de WhatsApp *"}
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            required
          />

          <input
            type="email"
            className={inputClass}
            placeholder={isEnglish ? "Email (optional)" : "Email (opcional)"}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
      </div>

      <div className="border-t border-white/10 pt-6">
        <h3 className="mb-5 text-lg font-medium text-white">
          {isEnglish ? "About your event" : "Sobre tu evento"}
        </h3>

        <label className={labelClass}>
          {isEnglish ? "Type of event *" : "Tipo de evento *"}
        </label>

        <div className="flex flex-wrap gap-2">
          {eventOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setEventType(option)}
              className={`${optionClass} ${
                eventType === option ? "bg-amber-400 text-black" : ""
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <label className={`${labelClass} mt-6`}>
          {isEnglish ? "Event date *" : "Fecha del evento *"}
        </label>

        <input
          type="date"
          className={inputClass}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          min={new Date().toLocaleDateString("en-CA")}
          required
        />

        <label className={`${labelClass} mt-6`}>
          {isEnglish ? "Location or venue name *" : "Ubicación o nombre del salón *"}
        </label>

        <input
          className={inputClass}
          placeholder={isEnglish ? "City, venue or address" : "Ciudad, salón o dirección"}
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          required
        />

        <label className={`${labelClass} mt-6`}>
          {isEnglish ? "Approximate number of guests *" : "Cantidad aproximada de invitados *"}
        </label>

        <select
          className={`${inputClass} appearance-none`}
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
          required
        >
          <option value="" disabled>
            {isEnglish ? "Select a range" : "Seleccioná una cantidad"}
          </option>
          {guestOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="border-t border-white/10 pt-6">
        <h3 className="mb-3 text-lg font-medium text-white">
          {isEnglish ? "Artistic proposal" : "Propuesta artística"}
        </h3>

        <p className="mb-5 text-sm text-zinc-400">
          {isEnglish
            ? "Select one or more options *"
            : "Seleccioná una o más opciones *"}
        </p>

        <div className="flex flex-wrap gap-2">
          {experienceOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => toggleExperience(option)}
              className={`${optionClass} ${
                experience.includes(option) ? "bg-amber-400 text-black" : ""
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {experience.includes(experienceOptions[1]) && (
          <input
            className={`${inputClass} mt-4`}
            type="number"
            min="2"
            placeholder={
              isEnglish ? "Number of dancers" : "¿Cuántas odaliscas?"
            }
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        )}
      </div>

      <div className="border-t border-white/10 pt-6">
        <label className={labelClass}>
          {isEnglish ? "Additional comments (optional)" : "Comentarios adicionales (opcional)"}
        </label>

        <textarea
          className={`${inputClass} min-h-28 resize-y`}
          placeholder={
            isEnglish
              ? "Tell us anything else about your event..."
              : "Contanos algún detalle adicional sobre tu evento..."
          }
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          rows={4}
        />
      </div>

      {error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </p>
      )}

      <p className="text-xs text-zinc-500">
        {isEnglish ? "* Required fields" : "* Campos obligatorios"}
      </p>

      <button
        type="submit"
        className="w-full rounded-full bg-amber-400 px-8 py-5 text-base font-semibold text-black transition hover:bg-amber-300"
      >
        {isEnglish ? "SEND PROPOSAL REQUEST" : "ENVIAR SOLICITUD DE PROPUESTA"}
      </button>
    </form>
  );
}
