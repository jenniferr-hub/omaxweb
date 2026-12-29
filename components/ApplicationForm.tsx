'use client';

import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  FileText,
  Loader2,
  Mic,
  Pause,
  Phone,
  Play,
  RotateCcw,
  Square,
  Upload
} from 'lucide-react';

/*
 * Same application form as https://clients.omaxstaffing.com/apply
 * (same fields, validation, resume upload, voice note and backend).
 */

const SUPABASE_URL = 'https://gstcmcpwusvowoabzhzj.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdzdGNtY3B3dXN2b3dvYWJ6aHpqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjEwNzEyODEsImV4cCI6MjA3NjY0NzI4MX0.Zlbh4GMaUEO-YT08VzkwkhYJ7zGY7Vtm63IPNurdUVY';

const MAX_RESUME_BYTES = 10 * 1024 * 1024;
const RESUME_MIMES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
];
const LOCATIONS = [
  { value: 'POP', label: 'Puerto Plata (POP)' },
  { value: 'STI', label: 'Santiago (STI)' },
  { value: 'BOG', label: 'Bogotá (BOG)' }
];
const REFERRAL_SOURCES = ['Instagram', 'Facebook', 'LinkedIn', 'Google Ads', 'Referred by a Friend'];

const inputBase =
  'w-full rounded-xl border-2 bg-white px-4 py-3 text-[14.5px] font-medium text-navy-950 outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:opacity-60';
const inputOk = 'border-slate-200 focus:border-brand-500 focus:ring-brand-100';
const inputErr = 'border-red-300 focus:border-red-400 focus:ring-red-100';

function audioExt(type: string) {
  switch ((type || '').split(';')[0].trim().toLowerCase()) {
    case 'audio/mp4':
    case 'video/mp4':
      return 'mp4';
    case 'audio/x-m4a':
      return 'm4a';
    case 'audio/ogg':
      return 'ogg';
    case 'audio/wav':
    case 'audio/x-wav':
    case 'audio/wave':
      return 'wav';
    default:
      return 'webm';
  }
}

async function uploadApplicationFile(file: File | Blob, folder: 'resumes' | 'voice-notes', ext?: string) {
  const extension =
    file instanceof File && !ext ? file.name.split('.').pop() || 'bin' : ext || 'bin';
  const toSend =
    file instanceof File && !ext ? file : new File([file], `upload.${extension}`, { type: file.type });
  const body = new FormData();
  body.append('folder', folder);
  body.append('file', toSend);
  const res = await fetch(`${SUPABASE_URL}/functions/v1/upload-application-file`, {
    method: 'POST',
    headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
    body
  });
  let data: { path?: string; error?: string } | null = null;
  try {
    data = await res.json();
  } catch {
    /* ignore */
  }
  if (!res.ok || !data?.path) throw new Error(data?.error || 'Upload failed');
  return data.path;
}

async function submitApplication(payload: Record<string, unknown>) {
  const res = await fetch(`${SUPABASE_URL}/functions/v1/submit-application`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  let data: { error?: string; rateLimited?: boolean } | null = null;
  try {
    data = await res.json();
  } catch {
    /* ignore */
  }
  if (!res.ok) throw new Error(data?.error || 'Failed to submit application. Please try again.');
  if (data?.error) {
    if (data.rateLimited) {
      throw new Error('Too many applications submitted. Please try again in an hour.');
    }
    throw new Error(data.error);
  }
}

function fmtTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p className="mt-1.5 text-[13px] font-semibold text-red-600">{msg}</p>;
}

/* ---------------- Voice recorder ---------------- */

function VoiceRecorder({
  hasRecording,
  onRecordingComplete,
  onClear,
  error
}: {
  hasRecording: boolean;
  onRecordingComplete: (blob: Blob) => void;
  onClear: () => void;
  error?: string;
}) {
  const [status, setStatus] = useState<'idle' | 'recording' | 'recorded' | 'playing'>(
    hasRecording ? 'recorded' : 'idle'
  );
  const [seconds, setSeconds] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioUrlRef = useRef<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      audioRef.current?.pause();
    };
  }, []);

  const start = async () => {
    setMicError(null);
    chunksRef.current = [];
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const mime = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : 'audio/mp4';
      const recorder = new MediaRecorder(stream, { mimeType: mime });
      recorderRef.current = recorder;
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mime });
        if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = URL.createObjectURL(blob);
        onRecordingComplete(blob);
        setStatus('recorded');
        stream.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      };
      recorder.start(100);
      setStatus('recording');
      setSeconds(0);
      timerRef.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } catch (err) {
      const name = (err as { name?: string })?.name;
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        setMicError('Microphone access denied. Please allow microphone access to record.');
      } else if (name === 'NotFoundError') {
        setMicError('No microphone found. Please connect a microphone and try again.');
      } else {
        setMicError('Could not access microphone. Please try again.');
      }
    }
  };

  const stop = () => {
    if (recorderRef.current && recorderRef.current.state === 'recording') recorderRef.current.stop();
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const play = () => {
    if (!audioUrlRef.current) return;
    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrlRef.current);
      audioRef.current.onended = () => setStatus('recorded');
    }
    audioRef.current.play();
    setStatus('playing');
  };

  const pause = () => {
    audioRef.current?.pause();
    setStatus('recorded');
  };

  const reset = () => {
    audioRef.current?.pause();
    audioRef.current = null;
    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = null;
    }
    chunksRef.current = [];
    setSeconds(0);
    onClear();
    setStatus('idle');
  };

  const boxTone =
    status === 'recorded' || status === 'playing'
      ? 'border-emerald-400 bg-emerald-50'
      : status === 'recording'
        ? 'border-red-400 bg-red-50'
        : error
          ? 'border-red-300 bg-red-50/40'
          : 'border-slate-300 hover:border-brand-500';

  return (
    <div>
      <div className={`rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${boxTone}`}>
        {status === 'idle' && (
          <div className="space-y-3">
            <Mic className="mx-auto h-8 w-8 text-slate-400" />
            <p className="text-sm text-slate-500">Click to record your voice note</p>
            <button
              type="button"
              onClick={start}
              className="inline-flex items-center gap-2 rounded-full border-2 border-navy-950/15 bg-white px-5 py-2.5 text-[14px] font-extrabold text-navy-950 transition hover:border-navy-950/40 hover:bg-amber-50"
            >
              <Mic size={16} /> Start Recording
            </button>
          </div>
        )}

        {status === 'recording' && (
          <div className="space-y-3">
            <div className="relative mx-auto flex h-12 w-12 animate-pulse items-center justify-center rounded-full bg-red-500">
              <Mic size={22} className="text-white" />
            </div>
            <p className="font-mono text-lg font-semibold text-red-600">{fmtTime(seconds)}</p>
            <p className="text-sm text-slate-500">Recording in progress...</p>
            <button
              type="button"
              onClick={stop}
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 text-[14px] font-extrabold text-white transition hover:bg-red-700"
            >
              <Square size={14} className="fill-current" /> Stop Recording
            </button>
          </div>
        )}

        {(status === 'recorded' || status === 'playing') && (
          <div className="space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500">
              <Mic size={22} className="text-white" />
            </div>
            <p className="text-sm font-semibold text-emerald-600">
              Recording complete ({fmtTime(seconds)})
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {status === 'playing' ? (
                <button
                  type="button"
                  onClick={pause}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-navy-950/15 bg-white px-4 py-2 text-[13px] font-extrabold text-navy-950 transition hover:border-navy-950/40"
                >
                  <Pause size={14} /> Pause
                </button>
              ) : (
                <button
                  type="button"
                  onClick={play}
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-navy-950/15 bg-white px-4 py-2 text-[13px] font-extrabold text-navy-950 transition hover:border-navy-950/40"
                >
                  <Play size={14} /> Play
                </button>
              )}
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-navy-950/15 bg-white px-4 py-2 text-[13px] font-extrabold text-navy-950 transition hover:border-navy-950/40"
              >
                <RotateCcw size={14} /> Re-record
              </button>
            </div>
          </div>
        )}
      </div>
      {micError && <FieldError msg={micError} />}
      <FieldError msg={error} />
    </div>
  );
}

/* ---------------- Main form ---------------- */

type Fields = {
  fullName: string;
  whatsappNumber: string;
  email: string;
  location: string;
  workAuthorizedDR: string;
  referralSource: string;
  referrerName: string;
};

const emptyFields: Fields = {
  fullName: '',
  whatsappNumber: '',
  email: '',
  location: '',
  workAuthorizedDR: '',
  referralSource: '',
  referrerName: ''
};

function validate(fields: Fields, resume: File | null, voiceNote: Blob | null) {
  const errors: Partial<Record<keyof Fields, string>> = {};
  const extra: { resume?: string; voice?: string } = {};

  if (fields.fullName.trim().length < 2) errors.fullName = 'Full name must be at least 2 characters';
  if (fields.whatsappNumber.trim().length < 10)
    errors.whatsappNumber = 'Please enter a valid WhatsApp number';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = 'Please enter a valid email address';
  if (!fields.location) errors.location = 'Please select your location';
  if (!fields.workAuthorizedDR)
    errors.workAuthorizedDR = 'Please select your work authorization status';
  if (!fields.referralSource) errors.referralSource = 'Please select how you heard about us';
  if (fields.referralSource === 'Referred by a Friend' && fields.referrerName.trim().length < 2) {
    errors.referrerName = 'Please enter the name of the person who referred you';
  }
  if (!resume) extra.resume = 'Resume is required';
  if (!voiceNote) extra.voice = 'Voice note is required. Please record your voice note.';

  return { errors, extra };
}

export default function ApplicationForm() {
  const [fields, setFields] = useState<Fields>(emptyFields);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [resume, setResume] = useState<File | null>(null);
  const [resumeError, setResumeError] = useState<string | undefined>();
  const [voiceNote, setVoiceNote] = useState<Blob | null>(null);
  const [voiceError, setVoiceError] = useState<string | undefined>();
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [sent, setSent] = useState(false);

  const setField = (name: keyof Fields, value: string) => {
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const next = { ...prev };
      delete next[name];
      return next;
    });
  };

  const onResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setResumeError(undefined);
    const file = e.target.files?.[0];
    if (!file) {
      setResume(null);
      return;
    }
    const extOk = /\.(pdf|docx?|PDF|DOCX?)$/.test(file.name);
    if (!RESUME_MIMES.includes(file.type) && !extOk) {
      setResumeError('Please upload a PDF or Word document');
      setResume(null);
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setResumeError('File size must be less than 10MB');
      setResume(null);
      return;
    }
    setResume(file);
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const { errors: nextErrors, extra } = validate(fields, resume, voiceNote);
    setErrors(nextErrors);
    setResumeError(extra.resume);
    setVoiceError(extra.voice);
    if (Object.keys(nextErrors).length || extra.resume || extra.voice) return;

    setSubmitting(true);
    try {
      const [resumePath, voiceNotePath] = await Promise.all([
        uploadApplicationFile(resume as File, 'resumes'),
        uploadApplicationFile(voiceNote as Blob, 'voice-notes', audioExt((voiceNote as Blob).type))
      ]);
      await submitApplication({
        fullName: fields.fullName.trim(),
        whatsappNumber: fields.whatsappNumber.trim(),
        email: fields.email.trim(),
        location: fields.location,
        resumePath,
        voiceNotePath,
        referralSource: fields.referralSource,
        referrerName: fields.referrerName.trim(),
        workAuthorizedDR: fields.workAuthorizedDR,
        jobPositionId: null,
        honeypot
      });
      setSent(true);
    } catch (err) {
      const raw = (err as Error)?.message || '';
      let message = 'Failed to submit application. Please try again.';
      if (raw.includes('row-level security') || raw.includes('RLS')) {
        message = 'There was a server configuration issue. Please try again in a few moments.';
      } else if (raw.includes('Failed to fetch') || raw.includes('NetworkError')) {
        message = 'Network error. Please check your connection and try again.';
      } else if (raw) {
        message = raw;
      }
      setSubmitError(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div className="py-10 text-center" role="status">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 size={34} />
        </span>
        <h3 className="font-display mt-4 text-2xl font-extrabold text-navy-950">
          Application Submitted!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-[15px] leading-relaxed text-slate-600">
          Thank you for your interest. Our recruitment team will review your application and contact
          you within 3-5 business days.
        </p>
      </div>
    );
  }

  const country = fields.location === 'BOG' ? 'Colombia' : 'Dominican Republic';

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-5">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label className="block">
        <span className="mb-1.5 block text-[14px] font-bold text-navy-950">Full Name</span>
        <input
          type="text"
          name="fullName"
          autoComplete="name"
          placeholder="John Doe"
          value={fields.fullName}
          onChange={(e) => setField('fullName', e.target.value)}
          aria-invalid={!!errors.fullName}
          className={`${inputBase} ${errors.fullName ? inputErr : inputOk}`}
        />
        <FieldError msg={errors.fullName} />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[14px] font-bold text-navy-950">WhatsApp Number</span>
        <span className="relative block">
          <Phone
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="tel"
            name="whatsappNumber"
            autoComplete="tel"
            placeholder="+1 (809) 555-1234"
            value={fields.whatsappNumber}
            onChange={(e) => setField('whatsappNumber', e.target.value)}
            aria-invalid={!!errors.whatsappNumber}
            className={`${inputBase} pl-11 ${errors.whatsappNumber ? inputErr : inputOk}`}
          />
        </span>
        <p className="mt-1.5 text-[13px] text-slate-500">
          This will be used for all WhatsApp communications
        </p>
        <FieldError msg={errors.whatsappNumber} />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[14px] font-bold text-navy-950">Email Address</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="john@example.com"
          value={fields.email}
          onChange={(e) => setField('email', e.target.value)}
          aria-invalid={!!errors.email}
          className={`${inputBase} ${errors.email ? inputErr : inputOk}`}
        />
        <FieldError msg={errors.email} />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[14px] font-bold text-navy-950">Location</span>
        <select
          name="location"
          value={fields.location}
          onChange={(e) => setField('location', e.target.value)}
          aria-invalid={!!errors.location}
          className={`${inputBase} appearance-none ${
            fields.location ? '' : 'text-slate-500'
          } ${errors.location ? inputErr : inputOk}`}
        >
          <option value="" disabled>
            Select your location
          </option>
          {LOCATIONS.map((l) => (
            <option key={l.value} value={l.value}>
              {l.label}
            </option>
          ))}
        </select>
        <FieldError msg={errors.location} />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[14px] font-bold text-navy-950">
          Are you legally authorized to work in {country}?
        </span>
        <select
          name="workAuthorizedDR"
          value={fields.workAuthorizedDR}
          onChange={(e) => setField('workAuthorizedDR', e.target.value)}
          aria-invalid={!!errors.workAuthorizedDR}
          className={`${inputBase} ${fields.workAuthorizedDR ? '' : 'text-slate-500'} ${
            errors.workAuthorizedDR ? inputErr : inputOk
          }`}
        >
          <option value="" disabled>
            Select an option
          </option>
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>
        <FieldError msg={errors.workAuthorizedDR} />
      </label>

      <label className="block">
        <span className="mb-1.5 block text-[14px] font-bold text-navy-950">
          How did you hear about us?
        </span>
        <select
          name="referralSource"
          value={fields.referralSource}
          onChange={(e) => setField('referralSource', e.target.value)}
          aria-invalid={!!errors.referralSource}
          className={`${inputBase} ${fields.referralSource ? '' : 'text-slate-500'} ${
            errors.referralSource ? inputErr : inputOk
          }`}
        >
          <option value="" disabled>
            Select an option
          </option>
          {REFERRAL_SOURCES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <FieldError msg={errors.referralSource} />
      </label>

      {fields.referralSource === 'Referred by a Friend' && (
        <label className="block">
          <span className="mb-1.5 block text-[14px] font-bold text-navy-950">
            Name of person who referred you
          </span>
          <input
            type="text"
            name="referrerName"
            placeholder="Enter their full name"
            value={fields.referrerName}
            onChange={(e) => setField('referrerName', e.target.value)}
            aria-invalid={!!errors.referrerName}
            className={`${inputBase} ${errors.referrerName ? inputErr : inputOk}`}
          />
          <FieldError msg={errors.referrerName} />
        </label>
      )}

      <div>
        <p className="mb-1.5 text-[14px] font-bold text-navy-950">Resume (PDF or Word)</p>
        <input
          id="resume-upload"
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={onResumeChange}
          className="sr-only"
        />
        <label
          htmlFor="resume-upload"
          className={`block cursor-pointer rounded-2xl border-2 border-dashed p-5 text-center transition-colors ${
            resume
              ? 'border-emerald-400 bg-emerald-50'
              : resumeError
                ? 'border-red-300 bg-red-50/40'
                : 'border-slate-300 hover:border-brand-500'
          }`}
        >
          <FileText
            size={30}
            className={`mx-auto mb-2 ${resume ? 'text-emerald-600' : 'text-slate-400'}`}
          />
          {resume ? (
            <p className="break-all text-sm font-bold text-emerald-600">{resume.name}</p>
          ) : (
            <p className="text-sm text-slate-500">Click to upload resume</p>
          )}
        </label>
        <FieldError msg={resumeError} />
      </div>

      <div>
        <p className="mb-1.5 text-[14px] font-bold text-navy-950">
          Voice Note (30-90 seconds about your experience)
        </p>
        <VoiceRecorder
          hasRecording={!!voiceNote}
          onRecordingComplete={(blob) => {
            setVoiceNote(blob);
            setVoiceError(undefined);
          }}
          onClear={() => setVoiceNote(null)}
          error={voiceError}
        />
      </div>

      {submitError && (
        <p
          role="alert"
          className="rounded-2xl border-2 border-red-200 bg-red-50 px-4 py-3 text-[14px] font-semibold text-red-700"
        >
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-1 flex w-full items-center justify-center gap-2 rounded-full bg-navy-950 px-7 py-3.5 text-[15px] font-extrabold text-white shadow-[0_10px_24px_rgba(0,76,117,0.22)] transition hover:-translate-y-0.5 hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
      >
        {submitting ? (
          <>
            <Loader2 size={18} className="animate-spin" /> Submitting...
          </>
        ) : (
          <>
            <Upload size={17} /> Submit Application
          </>
        )}
      </button>
      <p className="text-center text-[12.5px] leading-relaxed text-slate-500">
        By submitting, you agree that O-Max Staffing may contact you about this application.
      </p>
    </form>
  );
}
