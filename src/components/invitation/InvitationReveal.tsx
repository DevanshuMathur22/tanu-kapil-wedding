"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";


const weddingTimestamp = new Date("2027-02-02T00:00:00+05:30").getTime();
const calendarInvite = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Tanu and Kapil//Wedding Invitation//EN",
  "CALSCALE:GREGORIAN",
  "BEGIN:VEVENT",
  "UID:tanu-kapil-wedding-20270202@invitation",
  "DTSTAMP:20261230T000000Z",
  "DTSTART:20270202T013000Z",
  "DTEND:20270202T183000Z",
  "SUMMARY:Tanu & Kapil Wedding Celebrations",
  "LOCATION:Kiran Paradise\\, Iskcon Road\\, Jaipur\\, Rajasthan 302020",
  "DESCRIPTION:Join us to celebrate the wedding of Tanu and Kapil.",
  "END:VEVENT",
  "END:VCALENDAR",
].join("\r\n");

export default function InvitationReveal() {
  const reduceMotion = useReducedMotion();
  const [dateRevealStep, setDateRevealStep] = useState(0);
  const [shareStatus, setShareStatus] = useState("");
  const scratchCanvasRef = useRef<HTMLCanvasElement>(null);
  const scratchDistanceRef = useRef(0);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const movedRef = useRef(false);
  const [countdown, setCountdown] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  } | null>(null);

  useEffect(() => {
    const updateCountdown = () => {
      const remaining = Math.max(0, weddingTimestamp - Date.now());
      setCountdown({
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining % 86400000) / 3600000),
        minutes: Math.floor((remaining % 3600000) / 60000),
        seconds: Math.floor((remaining % 60000) / 1000),
      });
    };

    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (dateRevealStep === 0 || dateRevealStep >= 9) return;
    const timer = window.setTimeout(() => setDateRevealStep((step) => step + 1), 760);
    return () => window.clearTimeout(timer);
  }, [dateRevealStep]);

  useEffect(() => {
    if (dateRevealStep !== 0) return;
    const canvas = scratchCanvasRef.current;
    if (!canvas) return;
    const paintCover = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gradient = ctx.createLinearGradient(0, 0, rect.width, rect.height);
      gradient.addColorStop(0, "#8f2441");
      gradient.addColorStop(.5, "#c84d48");
      gradient.addColorStop(1, "#d9a043");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.strokeStyle = "rgba(255,235,179,.82)";
      ctx.lineWidth = 2;
      ctx.strokeRect(12, 12, rect.width - 24, rect.height - 24);
      ctx.strokeStyle = "rgba(255,235,179,.42)";
      ctx.lineWidth = 1;
      ctx.strokeRect(19, 19, rect.width - 38, rect.height - 38);
    };
    paintCover();
    const observer = new ResizeObserver(paintCover);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [dateRevealStep]);

  const scratch = (event: React.PointerEvent<HTMLButtonElement>) => {
    const canvas = scratchCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || dateRevealStep !== 0) return;
    const rect = canvas.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    if (lastPointRef.current) {
      const dx = point.x - lastPointRef.current.x;
      const dy = point.y - lastPointRef.current.y;
      const distance = Math.hypot(dx, dy);
      scratchDistanceRef.current += distance;
      if (distance > 3) movedRef.current = true;
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 38;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(point.x, point.y, 19, 0, Math.PI * 2);
      ctx.fill();
      if (scratchDistanceRef.current > rect.width * 2.1) setDateRevealStep(1);
    }
    lastPointRef.current = point;
  };

  const startReveal = () => {
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    setDateRevealStep(1);
  };

  const shareInvitation = async () => {
    const shareData = {
      title: "Tanu & Kapil | Wedding Invitation",
      text: "Join us for Tanu and Kapil's wedding celebrations on 2 February 2027.",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareStatus("Invitation shared");
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setShareStatus("Invitation link copied");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(shareData.url);
        setShareStatus("Invitation link copied");
      } catch {
        setShareStatus("You can copy the invitation link from your browser address bar.");
      }
    }
  };

  return (
    <section id="invitation" className="wedding-scene">
      <motion.div
        className="wedding-page-turn-shade"
        aria-hidden="true"
        style={{ transformPerspective: 1100 }}
        initial={reduceMotion ? false : { opacity: .42, rotateY: -48 }}
        whileInView={{ opacity: 0, rotateY: 0 }}
        viewport={{ once: true, amount: .12 }}
        transition={{ duration: .85, ease: [0.22, .7, .25, 1] }}
      />
      <div className="wedding-grain" />
      <div className="wedding-aura" />


      <div className="wedding-corner wedding-corner-tl">✧</div>
      <div className="wedding-corner wedding-corner-tr">✧</div>
      <div className="wedding-corner wedding-corner-bl">✧</div>
      <div className="wedding-corner wedding-corner-br">✧</div>

      <div className="wedding-content">
        <motion.div
          className="wedding-top-floral"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        >
          ❀　✿　❀　✿　❀
        </motion.div>

        <motion.div
          className="wedding-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3 }}
        >
          <span>✧ A NEW BEGINNING ✧</span>
          <h2>The Celebration Begins</h2>
          <p>A BEAUTIFUL JOURNEY OF TWO HEARTS</p>
        </motion.div>

        <motion.div
          className="wedding-poster-wrap"
          initial={{ opacity: 0, y: 26, scale: .98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: .15 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
        >
          <span className="poster-frame-flower poster-flower-tl" aria-hidden="true">✿</span>
          <span className="poster-frame-flower poster-flower-tr" aria-hidden="true">✿</span>
          <span className="poster-frame-flower poster-flower-bl" aria-hidden="true">❀</span>
          <span className="poster-frame-flower poster-flower-br" aria-hidden="true">❀</span>
          <span className="poster-frame-jewel" aria-hidden="true">✧　❀　✧</span>
          <Image
            src="/wedding-invitation.png"
            alt="Tanu and Kapil beneath a flower-covered wedding mandap"
            width={1024}
            height={1536}
            sizes="(max-width: 600px) calc(100vw - 38px), min(900px, 100vw - 72px)"
            quality={75}
            priority
            className="wedding-poster-art"
          />
        </motion.div>

        <motion.div
          className="wedding-countdown combined-date-reveal"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 1.2 }}
        >
          <div className="combined-date-content">
            <div className="date-display">
              {dateRevealStep >= 1 && (
                <>
                  <span className="countdown-heading date-sequence-in">SAVE THE DATE</span>
                  <strong className="countdown-date">
                    <span className={`date-sequence-part ${dateRevealStep >= 2 ? "is-visible" : ""}`}>02</span>
                    <span className={`date-sequence-part ${dateRevealStep >= 3 ? "is-visible" : ""}`}> FEBRUARY</span>
                    <span className={`date-sequence-part ${dateRevealStep >= 4 ? "is-visible" : ""}`}> 2027</span>
                  </strong>
                  {dateRevealStep >= 4 && <small className="date-sequence-in">WITH LOVE, TANU &amp; KAPIL</small>}
                </>
              )}
            </div>
            <div className="countdown-grid">
              {countdown && [
                { label: "DAYS", value: countdown.days },
                { label: "HOURS", value: countdown.hours },
                { label: "MINUTES", value: countdown.minutes },
                { label: "SECONDS", value: countdown.seconds },
              ].map((unit, index) => (
                <div className={`countdown-unit ${dateRevealStep >= index + 5 ? "is-revealed" : ""}`} key={unit.label}>
                  <strong>{String(unit.value).padStart(2, "0")}</strong>
                  <span>{unit.label}</span>
                </div>
              ))}
            </div>
          </div>
          {dateRevealStep === 0 && (
            <button
              type="button"
              className="date-scratch-cover"
              aria-label="Scratch or tap to reveal the wedding date and countdown"
              onClick={startReveal}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                const rect = event.currentTarget.getBoundingClientRect();
                lastPointRef.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
              }}
              onPointerMove={(event) => {
                if (event.buttons === 1 || event.pointerType === "touch") scratch(event);
              }}
              onPointerUp={() => { lastPointRef.current = null; }}
              onPointerCancel={() => { lastPointRef.current = null; }}
            >
              <canvas ref={scratchCanvasRef} className="date-scratch-canvas" aria-hidden="true" />
              <span className="date-scratch-ornament">✧　❧　✧</span>
              <strong>SCRATCH TO REVEAL</strong>
              <span>OR TAP HERE</span>
            </button>
          )}
          {dateRevealStep >= 9 && (
            <div className="wedding-rocket-fireworks" aria-hidden="true">
              <span className="rocket-launch rocket-left"><i /></span>
              <span className="rocket-launch rocket-left-high"><i /></span>
              <span className="rocket-launch rocket-third"><i /></span>
              <span className="rocket-launch rocket-center"><i /></span>
              <span className="rocket-launch rocket-center-high"><i /></span>
              <span className="rocket-launch rocket-right-center"><i /></span>
              <span className="rocket-launch rocket-right"><i /></span>
              <span className="rocket-launch rocket-right-high"><i /></span>
              <span className="rocket-launch rocket-far-left"><i /></span>
              <span className="rocket-launch rocket-far-right"><i /></span>
            </div>
          )}
        </motion.div>

        <motion.div
          className="wedding-details"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1, duration: 1.3 }}
        >
          <p className="wedding-message">
            Two souls, united by sacred vows, embarking on a beautiful journey of love, devotion and togetherness.
          </p>
          <p className="wedding-blessing-footer">॥ SHUBHAM BHAVATU ॥</p>
          <p className="wedding-invitation-line">
            Your presence and blessings will make this occasion truly auspicious.
          </p>
        </motion.div>

        <div className="invitation-actions">
          <a
            className="invitation-action-button"
            href={`data:text/calendar;charset=utf-8,${encodeURIComponent(calendarInvite)}`}
            download="tanu-kapil-wedding.ics"
          >
            ADD TO CALENDAR <span aria-hidden="true">✧</span>
          </a>
          <button type="button" className="invitation-action-button" onClick={shareInvitation}>
            SHARE INVITATION <span aria-hidden="true">↗</span>
          </button>
          <span className="invitation-share-status" aria-live="polite">{shareStatus}</span>
        </div>

        <motion.div
          className="wedding-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5 }}
        >
          <span>LET THE CELEBRATION BEGIN</span>
          <div>↓</div>
        </motion.div>
      </div>
    </section>
  );
}
