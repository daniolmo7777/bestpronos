// components/WinningCoupons.js
// Pas de 'use client' ici, ce composant s'exécute côté serveur

import { WONNING_COUPONS } from "@/constants/data";
import ScaleCarousel from "../Embla-carousel/ScaleCarousel";
import { Activity } from "lucide-react";
import "./WinningCoupons.css";

export default function WinningCoupons({
  whatsappLink,
}: {
  whatsappLink: string;
}) {
  const coupons = WONNING_COUPONS;

  return (
    <section id="winningCouponsSection">
      <h2 className="section-title">
        <Activity strokeWidth={2.2} aria-hidden="true" />
        Nos derniers coupons <span>gagnants</span>
      </h2>

      <p className="section-subtitle">
        Gains <strong>réels</strong>
        <span className="dot-sep">•</span>
        <strong>vérifiés</strong>
        <span className="dot-sep">•</span>
        mis à jour chaque semaine
      </p>

      {/* On passe les données au composant client */}
      <ScaleCarousel winCoupons={coupons} whatsappLink={whatsappLink} />
    </section>
  );
}
