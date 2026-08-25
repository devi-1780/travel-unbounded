'use client';

import { useState } from 'react';
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const COUNTRY_CODES = [
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'USA/Canada (+1)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+254', label: 'Kenya (+254)' },
  { code: '+65', label: 'Singapore (+65)' },
];

const HOTEL_CATEGORIES = ['Standard', 'Deluxe', 'Luxury'];

const initialState = {
  fullName: '',
  countryCode: '+91',
  contactNumber: '',
  email: '',
  dateOfTravel: '',
  numberOfPeople: 1,
  hotelCategory: '',
  numberOfChildren: 0,
};

function todayISO() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

export default function BookingForm({ destinationInterest }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (!/^[0-9]{6,14}$/.test(form.contactNumber.trim())) {
      nextErrors.contactNumber = 'Enter a valid phone number (digits only).';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!form.dateOfTravel) {
      nextErrors.dateOfTravel = 'Please pick a travel date.';
    } else {
      const chosen = new Date(form.dateOfTravel);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        nextErrors.dateOfTravel = 'Travel date must be in the future.';
      }
    }

    if (!form.numberOfPeople || Number(form.numberOfPeople) < 1) {
      nextErrors.numberOfPeople = 'At least 1 traveller is required.';
    }

    if (!form.hotelCategory) {
      nextErrors.hotelCategory = 'Please select a hotel category.';
    }

    if (form.numberOfChildren !== '' && Number(form.numberOfChildren) < 0) {
      nextErrors.numberOfChildren = 'Cannot be negative.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus('submitting');
    setServerMessage('');

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          numberOfPeople: Number(form.numberOfPeople),
          numberOfChildren: form.numberOfChildren === '' ? 0 : Number(form.numberOfChildren),
          destinationInterest: destinationInterest || null,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus('error');
        setServerMessage(data.message || 'Something went wrong. Please try again.');
        if (data.errors) setErrors((prev) => ({ ...prev, ...data.errors }));
        return;
      }

      setStatus('success');
      setServerMessage(data.message);
      setForm(initialState);
      setErrors({});
    } catch (err) {
      setStatus('error');
      setServerMessage('Network error — please check your connection and try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl bg-forest/5 p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-forest" />
        <h3 className="font-serif text-xl font-bold text-forest">Enquiry Sent!</h3>
        <p className="text-ink/70">{serverMessage}</p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-2 rounded-full border border-forest px-5 py-2 text-sm font-semibold text-forest hover:bg-forest hover:text-white"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === 'error' && (
        <div className="flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          {serverMessage}
        </div>
      )}

      <Field label="Full Name" error={errors.fullName}>
        <input
          type="text"
          name="fullName"
          value={form.fullName}
          onChange={handleChange}
          className={inputClass(errors.fullName)}
          placeholder="Jane Doe"
        />
      </Field>

      <div className="grid grid-cols-3 gap-3">
        <Field label="Code" error={errors.countryCode} className="col-span-1">
          <select
            name="countryCode"
            value={form.countryCode}
            onChange={handleChange}
            className={inputClass(errors.countryCode)}
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Contact Number" error={errors.contactNumber} className="col-span-2">
          <input
            type="tel"
            name="contactNumber"
            value={form.contactNumber}
            onChange={handleChange}
            className={inputClass(errors.contactNumber)}
            placeholder="9876543210"
          />
        </Field>
      </div>

      <Field label="Email" error={errors.email}>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className={inputClass(errors.email)}
          placeholder="jane@example.com"
        />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Date of Travel" error={errors.dateOfTravel}>
          <input
            type="date"
            name="dateOfTravel"
            min={todayISO()}
            value={form.dateOfTravel}
            onChange={handleChange}
            className={inputClass(errors.dateOfTravel)}
          />
        </Field>

        <Field label="Number of People" error={errors.numberOfPeople}>
          <input
            type="number"
            name="numberOfPeople"
            min={1}
            value={form.numberOfPeople}
            onChange={handleChange}
            className={inputClass(errors.numberOfPeople)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Hotel Category" error={errors.hotelCategory}>
          <select
            name="hotelCategory"
            value={form.hotelCategory}
            onChange={handleChange}
            className={inputClass(errors.hotelCategory)}
          >
            <option value="">Select...</option>
            {HOTEL_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Children (optional)" error={errors.numberOfChildren}>
          <input
            type="number"
            name="numberOfChildren"
            min={0}
            value={form.numberOfChildren}
            onChange={handleChange}
            className={inputClass(errors.numberOfChildren)}
          />
        </Field>
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-clay py-3 font-semibold text-white transition hover:bg-clay/90 disabled:opacity-60"
      >
        {status === 'submitting' && <Loader2 className="h-4 w-4 animate-spin" />}
        {status === 'submitting' ? 'Submitting...' : 'Send Enquiry'}
      </button>
    </form>
  );
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block text-sm font-medium text-ink/80 ${className}`}>
      {label}
      <div className="mt-1">{children}</div>
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

function inputClass(error) {
  return `w-full rounded-lg border px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-forest/40 ${
    error ? 'border-red-400' : 'border-forest/20'
  }`;
}
