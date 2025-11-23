import { Link } from "react-router-dom";
import { useState } from "react";

const slides = [
  {
    title: "Backend Uzmanlık Programı",
    desc: "Spring Boot, REST API, güvenlik ve gerçek ödeme entegrasyonları ile uçtan uca backend geliştirme.",
    tag: "Backend",
  },
  {
    title: "Modern Frontend Geliştirme",
    desc: "React, Tailwind CSS, router ve state yönetimi ile profesyonel SPA mimarisi.",
    tag: "Frontend",
  },
  {
    title: "Gerçek Proje Deneyimi",
    desc: "NeoAcademy projesini baştan sona geliştirirken portföyüne koyabileceğin gerçek bir ürün ortaya çıkar.",
    tag: "Proje Bazlı",
  },
];

export function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const activeSlide = slides[currentSlide];

  return (
    <div className="space-y-12">
      {/* HERO BÖLÜMÜ */}
      <section className="flex flex-col md:flex-row items-center gap-10">
        {/* Sol taraf - metin */}
        <div className="flex-1 space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-500/40 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
            FestAkademi • Online Hijyen Eğitim Platformu
          </span>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white">
            Hemen{" "}
            <span className="text-sky-400"> Online Hijyen Eğitim Kursumuza Katılın,</span>{" "}
            Güvenle E-Devlet Onaylı Hijyen Belgenizi Alın.
          </h1>

          <p className="text-sm md:text-base text-slate-300 max-w-xl">
            FestAkademi yalnızca birkaç adımda hijyen eğitimlerinizi tamamlayabileceğiniz,
            e-devlet onaylı hijyen belgenizi alabileceğiniz pratik bir platformdur.
            Hemen kayıt olun, hijyen sertifikanızı güvenle edinin!
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/register"
              className="inline-flex justify-center items-center rounded-lg bg-sky-600 hover:bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Kayıt Ol ve Başla
            </Link>
            <Link
              to="/login"
              className="inline-flex justify-center items-center rounded-lg border border-slate-600 hover:border-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors"
            >
              Zaten hesabım var
            </Link>
          </div>

          {/* Küçük istatistikler */}
          <div className="flex flex-wrap gap-6 text-sm text-slate-300">
            <div>
              <p className="text-xl font-bold text-white">Kayıt ol</p>
              <p className="text-xs text-slate-400">
               Kayıt formunu kolayca doldurun
              </p>
            </div>
            <div>
              <p className="text-xl font-bold text-white">Ödeme</p>
              <p className="text-xs text-slate-400">
                Güvenli ödeme seçenekleriyle ödemenizi yapın
              </p>
            </div>
            <div>
              <p className="text-xl font-bold text-white">Eğitim</p>
              <p className="text-xs text-slate-400">
                Hemen online hijyen eğitimine başlayın.
              </p>
            </div>
          </div>
        </div>

        {/* Sağ taraf - kart / görsel */}
        <div className="flex-1 w-full">
          <div className="relative rounded-2xl border border-sky-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950/60 p-5 shadow-[0_0_40px_rgba(56,189,248,0.25)]">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-medium text-sky-300">
                FestAkademi Sertifika Süreçleri
              </p>
              <span className="rounded-full bg-slate-900 px-2 py-1 text-[10px] text-slate-300 border border-slate-700">
                Online & E-Devlet Onaylı 
              </span>
            </div>

            <div className="space-y-3 text-xs text-slate-200">
              <div className="flex justify-between items-center bg-slate-900/60 rounded-xl px-3 py-2 border border-slate-700/80">
                <span>Kayıt oluştur &amp; Ödemeni yap</span>
                <span className="text-emerald-400 font-semibold">Tahmini süre 3 dk</span>
              </div>
              <div className="flex justify-between items-center bg-slate-900/60 rounded-xl px-3 py-2 border border-slate-700/80">
                <span>Giriş yap ve &amp; Eğitime başla</span>
                <span className="text-emerald-400 font-semibold">Tahmini süre 15 dk</span>
              </div>
              <div className="flex justify-between items-center bg-slate-900/60 rounded-xl px-3 py-2 border border-slate-700/80">
                <span>Sertifikan Hazır</span>
                <span className="text-amber-400 font-semibold">
                 tahmini süre 1 dk
                </span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs text-slate-300">
              <div className="rounded-xl bg-slate-900/70 border border-slate-700/80 px-2 py-3">
                <p className="text-lg font-bold text-white">1</p>
                <p>Kayıt &amp; Ödeme</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 border border-slate-700/80 px-2 py-3">
                <p className="text-lg font-bold text-white">2</p>
                <p>Derslere Erişim</p>
              </div>
              <div className="rounded-xl bg-slate-900/70 border border-slate-700/80 px-2 py-3">
                <p className="text-lg font-bold text-white">3</p>
                <p>E-devlet Onaylı Sertifika</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HAKKIMIZDA / PLATFORM HAKKINDA */}
      <section className="space-y-6">
        <h2 className="text-xl md:text-2xl font-bold text-white">
          FestAkademi Nedir?
        </h2>
        <p className="text-sm md:text-base text-slate-300 max-w-3xl">
          Fest Akademi, hijyen eğitimlerinizi kolayca tamamlayabileceğiniz,
          e-devlet onaylı hijyen belgenizi alabileceğiniz pratik bir online
          eğitim platformudur. Kullanıcı dostu arayüzü ve esnek öğrenme
          seçenekleriyle, istediğiniz zaman ve yerde hijyen sertifikanızı
          edinmenizi sağlar.
        </p>

        <div className="grid gap-4 md:grid-cols-3 text-sm">
          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
            <h3 className="font-semibold text-white mb-2">
              Gerçek Hayat Senaryosu
            </h3>
            <p className="text-slate-300 text-xs md:text-sm">
              Kullanıcı kayıt olur, ödeme yapar, hesabı aktif olur ve eğitime
              erişir. Tamamen gerçek bir ürün akışını kodlarsın.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
            <h3 className="font-semibold text-white mb-2">
              Full-Stack Deneyimi
            </h3>
            <p className="text-slate-300 text-xs md:text-sm">
              Hem backend hem frontend tarafında çalışarak, iş görüşmelerinde
              anlatabileceğin somut bir proje kazanırsın.
            </p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-slate-900/60 p-4">
            <h3 className="font-semibold text-white mb-2">
              Kariyer Odaklı İçerik
            </h3>
            <p className="text-slate-300 text-xs md:text-sm">
              Sadece teorik bilgi değil; CV’ne yazabileceğin, GitHub’ına
              koyabileceğin profesyonel bir proje geliştirirsin.
            </p>
          </div>
        </div>
      </section>

      {/* CAROUSEL: EĞİTİM İÇERİĞİ ÖZETİ */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xl md:text-2xl font-bold text-white">
            Eğitim İçeriğinden Öne Çıkanlar
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              className="h-8 w-8 rounded-full border border-slate-700 flex items-center justify-center text-slate-200 hover:border-sky-500 hover:text-sky-400 text-xs"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={nextSlide}
              className="h-8 w-8 rounded-full border border-slate-700 flex items-center justify-center text-slate-200 hover:border-sky-500 hover:text-sky-400 text-xs"
            >
              ›
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900/70 p-5 flex flex-col md:flex-row gap-4">
          <div className="flex-1 space-y-2">
            <span className="inline-flex text-[11px] px-2 py-1 rounded-full bg-sky-500/15 text-sky-300 border border-sky-500/40">
              {activeSlide.tag}
            </span>
            <h3 className="text-lg md:text-xl font-semibold text-white">
              {activeSlide.title}
            </h3>
            <p className="text-sm text-slate-300">{activeSlide.desc}</p>
          </div>

          <div className="md:w-52 flex items-center md:justify-end">
            <div className="w-full md:w-48 rounded-xl bg-slate-950/80 border border-slate-700 px-4 py-3 text-xs text-slate-300 space-y-1">
              <p className="font-semibold text-slate-100">
                Adım adım proje geliştirme
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Temel kurulum ve mimari</li>
                <li>Kimlik doğrulama ve yetkilendirme</li>
                <li>PayTR ödeme akışı</li>
                <li>Dashboard ve içerik erişimi</li>
              </ul>
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-400">
          Tüm modüller kayıt olduktan sonra hesabına özel panel üzerinden
          erişilebilir olacaktır.
        </p>
      </section>

      {/* CTA - ALT BANNER */}
      <section className="mt-4 rounded-2xl border border-emerald-500/30 bg-gradient-to-r from-emerald-600/20 via-slate-900 to-sky-700/20 p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-emerald-300">
            Hazır mısın?
          </p>
          <p className="text-sm md:text-base text-slate-100">
            NeoAcademy projesini birlikte sıfırdan inşa ederek gerçek bir
            yazılım geliştirici gibi çalışmaya başla.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs md:text-sm font-semibold text-white transition-colors"
          >
            Kayıt Ol
          </Link>
          <Link
            to="/payment"
            className="px-4 py-2 rounded-lg border border-emerald-400/70 text-xs md:text-sm font-semibold text-emerald-100 hover:border-emerald-200 transition-colors"
          >
            Ödeme Sürecini Gör
          </Link>
        </div>
      </section>
    </div>
  );
}
