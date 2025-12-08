"use client";

import Link from "next/link";
import { Shield, CheckCircle, Lock, Users } from "lucide-react";

export default function Hero() {
  const whatsappUrl = "https://wa.me/905344754086?text=" + encodeURIComponent("Merhaba, dijital güvenlik hizmetleriniz hakkında bilgi almak istiyorum.");

  return (
    <section id="anasayfa" className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 pt-32 pb-20 px-6 z-0">
      <div className="mx-auto max-w-4xl relative z-0">
        <div className="text-center space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            <Shield className="h-4 w-4" />
            Profesyonel Dijital Güvenlik Uzmanı
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            <span className="text-blue-600">Profesyonel Kiralık Hacker</span> ile{" "}
            <span className="text-gray-900">Hesap Kurtarma</span> ve{" "}
            <span className="text-blue-600">Siber Güvenlik</span> Hizmetleri
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            🔥 <strong className="text-gray-900">Instagram hesabı çalındı mı? Facebook hesabım çalındı? WhatsApp çalındı?</strong> 
            {" "}<strong className="text-blue-600">Profesyonel hacker kirala</strong>, <strong>güvenilir hacker bul</strong>! 
            {" "}<strong>Beyaz şapkalı hacker</strong>, <strong>etik hacker</strong>, 
            <strong> siber güvenlik uzmanı</strong> ekibimizle tüm hesaplarınızı geri alın. 7/24 acil profesyonel destek!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-8 py-4 text-lg font-semibold text-white hover:bg-green-700 transition-colors shadow-lg shadow-green-600/30"
            >
              Canlı Destek
            </a>
            <Link
              href="/kiralik-hacker"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-blue-600 bg-blue-600 px-8 py-4 text-lg font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Kiralık Hacker
            </Link>
            <Link
              href="/hacker-bul"
              className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-8 py-4 text-lg font-semibold text-gray-900 hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              Hacker Bul
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 justify-center pt-4">
            <div className="flex items-center gap-2 text-gray-700">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="font-medium">Güvenilir</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Lock className="h-5 w-5 text-green-500" />
              <span className="font-medium">Gizli</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Users className="h-5 w-5 text-green-500" />
              <span className="font-medium">Profesyonel</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <Shield className="h-5 w-5 text-green-500" />
              <span className="font-medium">7/24 Destek</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom border line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
    </section>
  );
}
