"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

export default function CelebrationScene() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="celebrations" className="celebration-scene">
      <motion.div
        className="wedding-page-turn-shade"
        aria-hidden="true"
        style={{ transformPerspective: 1100 }}
        initial={reduceMotion ? false : { opacity: 0.42, rotateY: -48 }}
        whileInView={{ opacity: 0, rotateY: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.85, ease: [0.22, 0.7, 0.25, 1] }}
      />
      <div className="celebration-grain" />
      <div className="celebration-lights" aria-hidden="true">
        <i className="twinkle-light light-a" /><i className="twinkle-light light-b" />
        <i className="twinkle-light light-c" /><i className="twinkle-light light-d" />
        <i className="twinkle-light light-e" /><i className="twinkle-light light-f" />
        <i className="twinkle-light light-g" /><i className="twinkle-light light-h" />
        <i className="twinkle-light light-i" /><i className="twinkle-light light-j" />
        <i className="twinkle-light light-k" /><i className="twinkle-light light-l" />
      </div>
      <div className="celebration-inner">
        <motion.div
          className="celebration-intro"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="celebration-eyebrow">॥ मंगलमय आयोजन ॥</span>
          <div className="celebration-floral">❀　✧　❀</div>
          <h2>Wedding Celebrations</h2>
          <p className="celebration-subtitle">
            A beautiful tapestry of traditions, rituals and togetherness.
          </p>
          <div className="celebration-divider">❧ ✧ ❧</div>
        </motion.div>

        <motion.article
          className="mehendi-feature"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span className="mehendi-cone mehendi-cone-left" aria-hidden="true" />
          <span className="mehendi-cone mehendi-cone-right" aria-hidden="true" />
          <div className="mehendi-henna-decor" aria-hidden="true">
            <span className="henna-vine henna-vine-left">❧ ✿ ❧ ✧ ❀ ❧</span>
            <span className="henna-vine henna-vine-right">❧ ✿ ❧ ✧ ❀ ❧</span>
            <span className="henna-paisley paisley-left">❦</span>
            <span className="henna-paisley paisley-right">❦</span>
            <span className="henna-sparkle sparkle-a">✧</span>
            <span className="henna-sparkle sparkle-b">✺</span>
            <span className="henna-sparkle sparkle-c">✧</span>
          </div>
          <div className="mehendi-extras" aria-hidden="true">
            <div className="mehendi-toran">✿ ❀ ✿ ❀ ✿ ❀ ✿ ❀ ✿</div>
            <span className="mehendi-mandala mandala-left">❋</span>
            <span className="mehendi-mandala mandala-right">❋</span>
            <span className="mehendi-bell bell-left">♢</span>
            <span className="mehendi-bell bell-right">♢</span>
            <span className="mehendi-petal petal-one">✿</span>
            <span className="mehendi-petal petal-two">❀</span>
            <span className="mehendi-petal petal-three">✿</span>
            <span className="mehendi-petal petal-four">❀</span>
            <span className="mehendi-diya diya-left">🪔</span>
            <span className="mehendi-diya diya-right">🪔</span>
          </div>
          <div className="mehendi-frame-rails" aria-hidden="true">
            <span className="mehendi-frame-rail rail-left">✿<i>✧</i>❧<i>✧</i>❀</span>
            <span className="mehendi-frame-rail rail-right">✿<i>✧</i>❧<i>✧</i>❀</span>
          </div>
          <motion.div
            className="mehendi-artwork"
            initial={reduceMotion ? false : { opacity: 0, scale: .975 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: .18 }}
            transition={{ duration: .75, ease: "easeOut" }}
          >
            <Image
              src="/mehendi-ceremony.jpg"
              alt="Traditional Mehendi ceremony with floral swing and bride"
              width={900}
              height={1600}
              sizes="(max-width: 600px) calc(100vw - 48px), min(900px, 100vw - 100px)"
              quality={75}
              loading="lazy"
            />
            <div className="mehendi-shlok">
              <span>॥ श्री गौरी नमः ॥</span>
              <p>सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके।</p>
              <p>शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥</p>
            </div>
          </motion.div>
          <div className="mehendi-caption">
            
            <h3>Mehendi Ceremony</h3>
            <small>01 FEBRUARY 2027 · 11:00 AM</small>
          </div>
        </motion.article>


      </div>
    </section>
  );
}
