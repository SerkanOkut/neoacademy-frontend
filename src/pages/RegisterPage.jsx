import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    phoneNumber: "",
    birthDate: "",
    tcNumber: "",
    usagePurpose: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // Burada istersen önce backend'e "geçici kayıt" atarsın,
    // şimdilik direkt ödeme sayfasına registrationData ile geçiyoruz.
    navigate("/payment", {
      state: {
        registrationData: form,
      },
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="w-full max-w-xl bg-slate-800/70 border border-slate-700 rounded-xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-center">
          NeoAcademy &ndash; Kayıt Ol
        </h1>

        {error && (
          <div className="mb-4 text-sm text-red-400 bg-red-950/40 border border-red-700 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Ad */}
          <div className="md:col-span-1">
            <label className="block text-sm mb-1" htmlFor="firstName">
              Ad
            </label>
            <input
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
              required
            />
          </div>

          {/* Soyad */}
          <div className="md:col-span-1">
            <label className="block text-sm mb-1" htmlFor="lastName">
              Soyad
            </label>
            <input
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
              required
            />
          </div>

          {/* E-posta */}
          <div className="md:col-span-1">
            <label className="block text-sm mb-1" htmlFor="email">
              E-posta
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
              required
            />
          </div>

          {/* Şifre */}
          <div className="md:col-span-1">
            <label className="block text-sm mb-1" htmlFor="password">
              Şifre
            </label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
              required
            />
          </div>

          {/* Telefon */}
          <div className="md:col-span-1">
            <label className="block text-sm mb-1" htmlFor="phoneNumber">
              Telefon
            </label>
            <input
              id="phoneNumber"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
              placeholder="05xx xxx xx xx"
            />
          </div>

          {/* Doğum Tarihi */}
          <div className="md:col-span-1">
            <label className="block text-sm mb-1" htmlFor="birthDate">
              Doğum Tarihi
            </label>
            <input
              id="birthDate"
              type="date"
              name="birthDate"
              value={form.birthDate}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
              required
            />
          </div>

          {/* T.C. Kimlik No */}
          <div className="md:col-span-1">
            <label className="block text-sm mb-1" htmlFor="tcNumber">
              T.C. Kimlik No
            </label>
            <input
              id="tcNumber"
              name="tcNumber"
              value={form.tcNumber}
              onChange={handleChange}
              maxLength={11}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
              required
            />
          </div>

          {/* Kullanım Amacı */}
          <div className="md:col-span-2">
            <label className="block text-sm mb-1" htmlFor="usagePurpose">
              Kullanım Amacı
            </label>
            <select
              id="usagePurpose"
              name="usagePurpose"
              value={form.usagePurpose}
              onChange={handleChange}
              className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm outline-none focus:border-sky-500"
              required
            >
              <option value="">Seçiniz</option>
              <option value="STUDENT">Gıda ve Su Sektörü</option>
              <option value="TEACHER">Güzellik ve Saç Bakım</option>
            </select>
          </div>

          <div className="md:col-span-2 mt-2">
            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-500 transition-colors rounded-lg py-2 text-sm font-semibold"
            >
              Kayıt Ol ve Ödeme Sayfasına Geç
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
