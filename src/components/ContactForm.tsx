import { useState, useCallback } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name: string;
  email: string;
  message: string;
}

type FieldKey = keyof FormData;

const MAX_MESSAGE_LENGTH = 500;

function validateName(value: string): string {
  if (!value.trim()) return "الاسم مطلوب";
  if (value.trim().length < 2) return "الاسم يجب أن يكون حرفين على الأقل";
  if (value.trim().length > 60) return "الاسم طويل جداً";
  return "";
}

function validateEmail(value: string): string {
  if (!value.trim()) return "البريد الإلكتروني مطلوب";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()))
    return "صيغة البريد الإلكتروني غير صحيحة";
  return "";
}

function validateMessage(value: string): string {
  if (!value.trim()) return "الرسالة مطلوبة";
  if (value.trim().length < 10) return "الرسالة قصيرة جداً (10 أحرف على الأقل)";
  if (value.length > MAX_MESSAGE_LENGTH)
    return `الرسالة تتجاوز الحد الأقصى (${MAX_MESSAGE_LENGTH} حرف)`;
  return "";
}

const validators: Record<FieldKey, (v: string) => string> = {
  name: validateName,
  email: validateEmail,
  message: validateMessage,
};

function ErrorMessage({ message }: { message: string }) {
  if (!message) return <div className="min-h-[18px]" />;
  return (
    <div className="flex items-center gap-1 mt-1 min-h-[18px]">
      <svg
        className="w-3.5 h-3.5 flex-shrink-0 fill-red-500"
        viewBox="0 0 16 16"
      >
        <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm-.75 4a.75.75 0 011.5 0v3.5a.75.75 0 01-1.5 0V5zm.75 7a1 1 0 110-2 1 1 0 010 2z" />
      </svg>
      <span className="text-xs text-red-500">{message}</span>
    </div>
  );
}

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div className="text-center py-10 px-4">
      <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
        <svg className="w-7 h-7 fill-green-500" viewBox="0 0 24 24">
          <path d="M20.3 5.3l-11 11-4.6-4.6-1.4 1.4 6 6 12.4-12.4z" />
        </svg>
      </div>
      <h2 className="text-lg font-medium text-gray-900 mb-2">
        تم إرسال رسالتك بنجاح!
      </h2>
      <p className="text-sm text-gray-500 leading-relaxed mb-6">
        شكراً لتواصلك معنا. سنراجع رسالتك ونرد عليك في أقرب وقت ممكن.
      </p>
      <button
        onClick={onReset}
        className="text-sm text-blue-500 underline underline-offset-2 bg-transparent border-none cursor-pointer"
      >
        إرسال رسالة أخرى
      </button>
    </div>
  );
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({
    name: "",
    email: "",
    message: "",
  });

  const [touched, setTouched] = useState<Record<FieldKey, boolean>>({
    name: false,
    email: false,
    message: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const progress = (() => {
    let filled = 0;
    if (!validateName(formData.name) && formData.name.trim()) filled++;
    if (!validateEmail(formData.email) && formData.email.trim()) filled++;
    if (!validateMessage(formData.message) && formData.message.trim()) filled++;
    return (filled / 3) * 100;
  })();

  const handleChange = useCallback(
    (field: FieldKey, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (touched[field]) {
        setErrors((prev) => ({ ...prev, [field]: validators[field](value) }));
      }
    },
    [touched]
  );

  const handleBlur = useCallback(
    (field: FieldKey) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => ({
        ...prev,
        [field]: validators[field](formData[field]),
      }));
    },
    [formData]
  );

  const handleSubmit = () => {
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);

    const newErrors: FormErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      message: validateMessage(formData.message),
    };
    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1400);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "" });
    setErrors({ name: "", email: "", message: "" });
    setTouched({ name: false, email: false, message: false });
    setIsSuccess(false);
  };

  const getInputClass = (field: FieldKey) => {
    const base =
      "w-full px-3.5 py-2.5 text-sm rounded-lg border outline-none transition-all duration-150 bg-white text-gray-900 placeholder-gray-400";
    if (errors[field] && touched[field])
      return `${base} border-red-400 ring-2 ring-red-100 focus:border-red-400`;
    if (!errors[field] && touched[field] && formData[field].trim())
      return `${base} border-green-400 focus:border-green-400 focus:ring-2 focus:ring-green-100`;
    return `${base} border-gray-200 hover:border-gray-300 focus:border-blue-400 focus:ring-2 focus:ring-blue-100`;
  };

  const charCount = formData.message.length;
  const charClass =
    charCount >= MAX_MESSAGE_LENGTH
      ? "text-red-500"
      : charCount > 450
      ? "text-yellow-500"
      : "text-gray-400";

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4" dir="rtl">
      <div className="w-full max-w-lg bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Progress bar */}
        <div className="h-0.5 bg-gray-100 w-full">
          <div
            className="h-full bg-blue-400 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="p-8">
          {isSuccess ? (
            <SuccessState onReset={handleReset} />
          ) : (
            <>
              <div className="mb-7">
                <h1 className="text-xl font-medium text-gray-900 mb-1.5">
                  تواصل معنا
                </h1>
                <p className="text-sm text-gray-500">
                  سنرد عليك في أقرب وقت ممكن.
                </p>
              </div>

              {/* Name */}
              <div className="mb-5">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  الاسم الكامل
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  placeholder="أدخل اسمك الكامل"
                  maxLength={60}
                  className={getInputClass("name")}
                />
                <ErrorMessage message={touched.name ? errors.name : ""} />
              </div>

              {/* Email */}
              <div className="mb-5">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  البريد الإلكتروني
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  placeholder="example@mail.com"
                  maxLength={100}
                  dir="ltr"
                  className={getInputClass("email")}
                />
                <ErrorMessage message={touched.email ? errors.email : ""} />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  الرسالة
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  placeholder="اكتب رسالتك هنا..."
                  maxLength={MAX_MESSAGE_LENGTH}
                  rows={5}
                  className={`${getInputClass("message")} resize-none`}
                />
                <div className="flex justify-between items-center mt-1">
                  <ErrorMessage message={touched.message ? errors.message : ""} />
                  <span className={`text-xs ${charClass}`}>
                    {charCount} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
              </div>

              {/* Submit */}
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-gray-300 active:scale-[0.99] transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
