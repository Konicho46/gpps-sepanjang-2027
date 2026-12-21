import { useState } from "react";
import { Heart, Copy, Check, QrCode } from "lucide-react";
import { GIVING_ACCOUNTS } from "../../data/givingData";

export default function GivingPage() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (account) => {
    navigator.clipboard?.writeText(account.accountNumber.replace(/\s+/g, ""));
    setCopiedId(account.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-20 space-y-12">
      <div className="max-w-2xl space-y-3">
        <span className="inline-block text-sm font-bold uppercase tracking-[0.2em] text-gold-300">
          Giving
        </span>
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
          Persembahan &amp; Dukungan Pelayanan
        </h2>
        <p className="text-lg sm:text-xl text-slate-300 leading-snug">
          “Hendaklah masing-masing memberikan menurut kerelaan hatinya, jangan dengan sedih hati
          atau karena paksaan, sebab Allah mengasihi orang yang memberi dengan sukacita.” —{" "}
          <span className="text-gold-300 font-bold">2 Korintus 9:7</span>
        </p>
      </div>

      {/* Bank Account Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {GIVING_ACCOUNTS.map((acc) => {
          const isCopied = copiedId === acc.id;
          return (
            <div
              key={acc.id}
              className="rounded-3xl bg-white/[0.05] border border-white/15 p-6 sm:p-7 space-y-5 hover:border-slateBlue-400/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full text-sm font-bold bg-slateBlue-500/20 text-slateBlue-200 border border-slateBlue-400/30">
                  {acc.bank}
                </span>
                <Heart className="w-5 h-5 text-crimson-500" />
              </div>

              <div className="space-y-1">
                <p className="text-sm text-slate-300 uppercase tracking-wider font-semibold">
                  {acc.purpose}
                </p>
                <p className="text-3xl sm:text-4xl font-extrabold text-white tracking-wider">
                  {acc.accountNumber}
                </p>
                <p className="text-base sm:text-lg text-slate-300 font-semibold">
                  a/n {acc.accountName}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(acc)}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border transition cursor-pointer ${
                  isCopied
                    ? "bg-gold-400/20 text-gold-300 border-gold-400/40"
                    : "bg-white/10 hover:bg-white/20 text-white border-white/20"
                }`}
              >
                {isCopied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Nomor Rekening Disalin</span>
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

      {/* QRIS Placeholder */}
      <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6">
        <div className="w-28 h-28 rounded-2xl bg-white text-navy-950 flex items-center justify-center shrink-0">
          <QrCode className="w-16 h-16" />
        </div>
        <div className="space-y-1.5 text-center sm:text-left">
          <h3 className="text-2xl font-extrabold text-white">QRIS Persembahan GPPS Sepanjang</h3>
          <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-snug">
            Area ini dapat diisi dengan gambar kode QRIS resmi gereja. Nomor rekening di atas
            dapat diganti langsung pada file{" "}
            <code className="text-gold-300">src/data/givingData.js</code>.
          </p>
        </div>
      </div>
    </section>
  );
}
