import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { useCmsData } from "../../context/CmsContext";
import TextReveal from "../common/TextReveal";

export default function GivingPage() {
  const [copiedId, setCopiedId] = useState(null);
  const giving = useCmsData("giving");

  const handleCopy = (account) => {
    navigator.clipboard?.writeText(account.accountNumber.replace(/\s+/g, ""));
    setCopiedId(account.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20 space-y-12">
      <div className="max-w-2xl space-y-3">
        <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-gold-700">
          Persembahan
        </span>
        <TextReveal as="h2" delay={0.08} stagger={0.1} className="text-4xl sm:text-5xl font-extrabold tracking-tight text-navy-950">
          Persembahan & Dukungan Pelayanan
        </TextReveal>
        <p className="text-lg sm:text-xl text-slate-600 leading-snug">
          “Berilah dengan tulus sesuai kerelaan hati, bukan karena terpaksa.
          Tuhan berkenan kepada pemberian yang diberikan dengan sukacita.” —{" "}
          <span className="text-gold-700 font-bold">2 Korintus 9:7</span>
        </p>
      </div>

      {/* Kartu rekening bank */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {giving.accounts.map((acc) => {
          const isCopied = copiedId === acc.id;
          return (
            <div
              key={acc.id}
              className="rounded-3xl bg-white border border-navy-950/10 p-6 sm:p-7 space-y-5 shadow-[0_12px_35px_rgba(15,33,56,0.07)] hover:border-slateBlue-400/50 transition-colors"
            >
              {acc.logo && (
                <div className="flex h-10 items-center">
                  <img
                    src={acc.logo}
                    alt={`Logo ${acc.bank}`}
                    className="max-h-10 max-w-36 object-contain object-left"
                  />
                </div>
              )}

              <div className="space-y-1">
                <p className="text-sm text-slate-600 uppercase tracking-wider font-semibold">
                  {acc.purpose}
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-navy-950 tracking-wider">
                  {acc.accountNumber}
                </p>
                <p className="text-base sm:text-lg text-slate-600 font-semibold">
                  Nama rekening: {acc.accountName}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(acc)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border transition cursor-pointer ${
                  isCopied
                    ? "bg-gold-100 text-gold-800 border-gold-400/50"
                    : "bg-navy-900 hover:bg-navy-800 text-white border-navy-900"
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Nomor rekening tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Nomor Rekening</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {giving.qrisImage && (
        <div className="rounded-3xl bg-white border border-navy-950/10 p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6 shadow-sm">
          <div className="w-28 h-28 rounded-2xl bg-white text-navy-950 flex items-center justify-center shrink-0">
            <img
              src={giving.qrisImage}
              alt="Kode QR persembahan GPPS Sepanjang"
              className="h-full w-full rounded-2xl object-contain"
            />
          </div>
          <div className="space-y-1.5 text-center sm:text-left">
            <TextReveal as="h3" stagger={0.08} className="text-2xl font-extrabold text-navy-950">
              Kode QR Persembahan GPPS Sepanjang
            </TextReveal>
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-snug">
              Scan kode QR untuk memberikan persembahan.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
