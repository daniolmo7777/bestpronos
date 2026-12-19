// components/Hero.js
import { COUPON_DATA } from "@/constants/data";
import { CouponData } from "@/types/dataTypes";
import { SquareCheckBig, Users, Lock } from "lucide-react";
import Image from "next/image";
import CtaBtn from "./CtaBtn";
import "./Hero.css";

export default function Hero() {
  const currentCoupon: CouponData = COUPON_DATA;

  // Fallbacks si la table est vide pour éviter un crash
  const odds = currentCoupon?.odds ? currentCoupon.odds.toFixed(2) : "—";
  const stake = currentCoupon?.stake
    ? `${currentCoupon.stake.toLocaleString("fr-FR")} FCFA`
    : "—";
  const gain = currentCoupon?.gain
    ? `${currentCoupon.gain.toLocaleString("fr-FR")} FCFA`
    : "—";
  const couponImage = currentCoupon?.image_url || "/assets/image.png";
  const whatsappUrl =
    currentCoupon?.whatsapp_link ||
    "https://whatsapp.com/channel/0029VbBaBPKEwEk5K7WG1y0r";

  return (
    <section id="heroSection" className="hero">
      <div className="hero-glow" />

      <div className="hero-logo">
        <Image
          src="/logo_pk.png"
          alt="Logo"
          width={110}
          height={110}
          priority
        />
      </div>

      <div className="badge">
        <span className="dot" />
        Coupon VIP vérifié — disponible aujourd'hui
      </div>

      <h1>
        Récupère le coupon
        <br />
        <span>du jour</span>
      </h1>

      <p className="sub">
        Analysé par nos experts • <strong>Cote {odds}</strong> • Accès réservé
        au groupe WhatsApp
      </p>

      <div className="ticket-wrap">
        <div className="ticket">
          <div className="ticket-header">
            <div>
              <div className="label">Coupon VIP</div>
              <div className="val">{currentCoupon.date}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="label">Cote totale</div>
              <div className="val gold">{odds}</div>
            </div>
          </div>

          <div className="ticket-image">
            <div className="ticket-image-inner">
              <Image
                src={couponImage}
                alt="Match du jour"
                width={400}
                height={400}
                fetchPriority="high"
                sizes="(max-width: 768px) 322px, 400px"
                priority
              />
            </div>
          </div>

          <div className="ticket-footer">
            <div>
              <div className="total-label">Mise</div>
              <div className="total-sub">{stake}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div className="total-label">Gain potentiel</div>
              <div className="total-val green">{gain}</div>
            </div>
          </div>
        </div>
      </div>

      <CtaBtn whatsappUrl={whatsappUrl} />

      <div className="proof-strip">
        <div className="proof-item">
          <span className="check">
            <SquareCheckBig size={16} />
          </span>
          <span>
            <strong>+23</strong> coupons validés cette semaine
          </span>
        </div>
        <div className="proof-item">
          <span className="users">
            <Users size={16} />
          </span>
          <span>
            <strong>+7 000</strong> parieurs nous font confiance
          </span>
        </div>
      </div>
    </section>
  );
}
