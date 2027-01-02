"use client";

import { motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import Image from "next/image";
import FloralCardFrame from "@/components/wedding-day/FloralCardFrame";
import { useRef } from "react";

const events = [
  { time: "7:00 AM", name: "Shri Ganesh Nimantran", visualLabel: "MANGAL AARAMBH", theme: "ganesh", image: "/ganesh-symbol.png", detail: "॥ श्री गणेशाय नमः ॥", invite: "भगवान श्री गणेश के पावन आशीर्वाद से हमारे शुभ विवाह समारोह का मंगलमय आरंभ। इस शुभ अवसर पर सपरिवार पधारकर अपनी उपस्थिति और आशीर्वाद प्रदान करें।" },
  { time: "9:00 AM", name: "Sakdi Bindayak", visualLabel: "KUL DEVTA KE AASHIRWAD", theme: "bindayak", image: "/Bindayak.jpg", detail: "श्रद्धा, परंपरा और मंगलकामनाएँ", invite: "परिवारजनों के साथ इस मंगलमय पारंपरिक रस्म में सम्मिलित होकर नवयुगल को अपना स्नेह और शुभाशीष प्रदान करें।" },
  { time: "11:00 AM", name: "Breakfast", visualLabel: "A JOYFUL MORNING", theme: "breakfast", image: "/breakfast.jpg", detail: "अपनों के संग खुशनुमा सुबह", invite: "आइए, स्वादिष्ट नाश्ते और अपनों की प्यारी संगत के साथ इस उत्सव भरी सुबह को और यादगार बनाएँ।" },
  { time: "12:15 PM", name: "Haldi Ceremony", visualLabel: "HALDI UTSAV", theme: "haldi", image: "/haldi-ceremony.jpg", detail: "हल्दी के रंग, खुशियों के संग", invite: "हल्दी की शुभ रस्म में रंग, उमंग, हंसी और संगीत के बीच शामिल होकर Tanu और Kapil को अपने प्यार और आशीर्वाद से सराबोर करें।" },
  { time: "1:30 PM", name: "Lunch", visualLabel: "PARIVAAR KE SANG", theme: "lunch", image: "/lunch.jpg", detail: "पंगत, परंपरा और परिवार का प्यार", invite: "सपरिवार पधारकर पारंपरिक पंगत में हमारे साथ भोजन का आनंद लें। अपनों के संग बिताए ये पल ही उत्सव की असली मिठास हैं।" },
  { time: "3:00 PM", name: "Bhaat Ceremony", visualLabel: "MAYRE KA SNEH", theme: "bhaat", image: "/bhaat.jpg", detail: "मायके के स्नेह और आशीर्वाद की रस्म", invite: "मामा पक्ष के स्नेह, मान-सम्मान और आशीर्वाद से सजी इस प्यारी पारिवारिक परंपरा में शामिल होकर समारोह की शोभा बढ़ाएँ।" },
  { time: "8:00 PM onwards", name: "Dinner", visualLabel: "SHUBH SANDHYA", theme: "dinner", image: "/dinner.jpg", detail: "स्वाद, स्नेह और खुशियों भरी शाम", invite: "रंगीन रोशनी, लज़ीज़ व्यंजनों और अपनों की महफिल के बीच हमारे साथ इस खूबसूरत शाम का आनंद लें।" },
  { time: "8:30 PM", name: "Welcome of Baraat", visualLabel: "BARAAT SWAGAT", theme: "baraat", image: "/baraat.jpg", detail: "ढोल, नगाड़े और शाही स्वागत", invite: "ढोल-नगाड़ों की गूंज और मंगल गीतों के साथ बारात का पारंपरिक स्वागत करने के लिए सपरिवार पधारें।" },
  { time: "Under the Fading Stars", name: "Vidaai", visualLabel: "NAYI SHURUAAT", theme: "vidaai", image: "/vidaai.jpg", detail: "दुआओं के संग नई शुरुआत", invite: "आँखों में यादें, दिल में अपनों का प्यार और होठों पर शुभकामनाएँ लिए, Tanu और Kapil की नई जिंदगी के लिए अपना आशीर्वाद दें।" },
];

function FoldableWeddingCard({ event, index }: { event: (typeof events)[number]; index: number }) {
  const reduceMotion = useReducedMotion();
  const sceneRef = useRef<HTMLElement>(null);
  const cardVisible = useInView(sceneRef, { once: false, amount: .22 });
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, .92]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, -7]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -18]);

  return (
    <motion.section ref={sceneRef} className="wedding-fold-scene" style={{ zIndex: index + 1 }}>
      <motion.article
        className="wedding-fold-card"
        data-theme={event.theme}
        initial={reduceMotion ? false : { opacity: .82, x: index % 2 === 0 ? -46 : 46, filter: "blur(1.5px)" }}
        animate={reduceMotion ? { opacity: 1, x: 0, filter: "blur(0px)" } : cardVisible ? { opacity: 1, x: 0, filter: "blur(0px)" } : { opacity: .82, x: index % 2 === 0 ? -46 : 46, filter: "blur(1.5px)" }}
        transition={{ duration: reduceMotion ? 0 : .55, ease: [0.22, .7, .25, 1] }}
        style={{ scale: reduceMotion ? 1 : scale, rotateX: reduceMotion ? 0 : rotateX, y: reduceMotion ? 0 : y, transformPerspective: 1200, transformOrigin: "top center" }}
      >
        <FloralCardFrame variant={index} />
        <motion.div
          className="wedding-fold-photo"
          initial={reduceMotion ? false : { opacity: 0, scale: .975 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: .2 }}
          transition={{ duration: .72, ease: "easeOut" }}
        >
          <Image fill sizes="(max-width: 600px) calc(100vw - 38px), min(680px, 100vw - 72px)" quality={75} className={event.name === "Vidaai" ? "vidaai-photo" : event.name === "Welcome of Baraat" ? "baraat-photo" : event.name === "Lunch" ? "lunch-photo" : event.name === "Haldi Ceremony" ? "haldi-photo" : event.name === "Breakfast" ? "breakfast-photo" : event.name === "Sakdi Bindayak" ? "bindayak-photo" : undefined} src={event.image} alt={`${event.name} celebration`} loading="lazy" />
        </motion.div>
        <div className="wedding-fold-content">
          <span className="wedding-fold-eyebrow">{event.visualLabel}</span>
          <span className="wedding-carousel-date">02 FEBRUARY 2027</span>
          <h3>{event.name}</h3>
          <span className="wedding-carousel-time">{event.time}</span>
          <p className="wedding-fold-detail">{event.detail}</p>
          <div className="wedding-carousel-divider">❧ ✧ ❧</div>
          <h4>You're Invited</h4>
          <p className="wedding-fold-invitation">{event.invite}</p>
        </div>
      </motion.article>
    </motion.section>
  );
}

export default function WeddingDayScene() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: .25 });

  return (
    <section ref={sectionRef} className="wedding-day-scene">
      <motion.div
        className="wedding-page-turn-shade"
        aria-hidden="true"
        style={{ transformPerspective: 1100 }}
        initial={reduceMotion ? false : { opacity: .42, rotateY: -48 }}
        whileInView={{ opacity: 0, rotateY: 0 }}
        viewport={{ once: true, amount: .12 }}
        transition={{ duration: .85, ease: [0.22, .7, .25, 1] }}
      />
      <div className="wedding-scene-effects" aria-hidden="true">
        <span className="wedding-petal petal-a">✿</span>
        <span className="wedding-petal petal-b">❀</span>
        <span className="wedding-petal petal-c">✿</span>
        <span className="wedding-petal petal-d">❀</span>
        <span className="wedding-petal petal-e">✿</span>
        <span className="wedding-petal petal-f">❀</span>
        <span className="wedding-petal petal-g">✿</span>
        <span className="wedding-petal petal-h">❁</span>
        <span className="wedding-petal petal-i">✿</span>
        <span className="wedding-petal petal-j">❀</span>
        <span className="wedding-petal petal-k">❁</span>
        <span className="wedding-petal petal-l">✿</span>
        <span className="wedding-petal petal-m">❀</span>
        <span className="wedding-petal petal-n">✿</span>
        <span className="wedding-petal petal-o">❁</span>
        <span className="wedding-petal petal-p">❀</span>
        <span className="wedding-diya diya-a">🪔</span>
        <span className="wedding-diya diya-b">🪔</span>
        <div className="wedding-scroll-progress"><motion.span style={{ scaleY: smoothProgress }} /></div>
      </div>
      <div className="wedding-day-inner">
        <motion.header className="wedding-day-intro" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
          <span>॥ शुभ विवाह ॥</span>
          <div className="wedding-day-floral">❀　✧　❀</div>
          <h2><span className="wedding-title-first">The Wedding</span> <span className="wedding-title-last">Day</span></h2>
          <p>A day filled with traditions, blessings and celebrations.</p>
          <div className="wedding-day-date">02 FEBRUARY 2027</div>
          <small>TUESDAY · KIRAN PARADISE · JAIPUR</small>
        </motion.header>

        <div className="wedding-carousel-heading">
          <span>THE DAY'S CELEBRATIONS</span>
          <h3>Nine moments, one beautiful celebration</h3>
          <div>❧　✧　❧</div>
        </div>

        <p className="wedding-fold-hint">SCROLL TO REVEAL EACH MOMENT</p>
        <div className="wedding-fold-stack">
          {events.map((item, index) => <FoldableWeddingCard event={item} index={index} key={item.name} />)}
        </div>

        <footer className="wedding-day-venue">
          <motion.span
            className="venue-diya-glow"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, y: 8, scale: .8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: .65, ease: "easeOut" }}
          >🪔</motion.span>
          <span>THE WEDDING VENUE</span>
          <h3>Kiran Paradise</h3>
          <p>Iskcon Road, Ward 27, Sector 101</p>
          <p>Mansarovar, Jaipur, Rajasthan 302020</p>
          <a className="venue-map-link" href="https://maps.app.goo.gl/34JJDY1EiWPtBF2z8?g_st=ac" target="_blank" rel="noreferrer">OPEN IN GOOGLE MAPS ↗</a>
          <motion.div className="venue-rsvp-layout" initial={{ opacity: 0, y: 35, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 1.1, ease: "easeOut" }}>
            <motion.div className="venue-qr" initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.25 }}>
              <motion.div className="venue-qr-code" initial={{ opacity: 0, scale: .92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .65, delay: .35, ease: "easeOut" }}>
                <Image src="/venue-qr.png" alt="Scan to open Kiran Paradise in Google Maps" width={200} height={200} sizes="200px" quality={75} loading="lazy" />
              </motion.div>
              <span>SCAN FOR DIRECTIONS</span>
            </motion.div>
            <motion.div className="venue-rsvp" initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.4 }}>
              <span className="rsvp-kicker">KINDLY REPLY</span>
              <h4>Devanshu Mathur</h4>
              <p className="rsvp-note">We would love to celebrate with you</p>
              <motion.a className="rsvp-phone" href="tel:+919664498007" aria-label="Call Devanshu at +91 96644 98007" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -2, scale: 1.015 }} whileTap={{ scale: .98 }} viewport={{ once: true }} transition={{ duration: .4, delay: .12 }}><span className="rsvp-contact-icon" aria-hidden="true">☎</span><span className="rsvp-contact-copy"><small>CALL</small><strong>+91 96644 98007</strong></span><span className="rsvp-contact-arrow" aria-hidden="true">↗</span></motion.a>
              <motion.a className="rsvp-phone" href="tel:+917737771037" aria-label="Call the family at +91 77377 71037" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -2, scale: 1.015 }} whileTap={{ scale: .98 }} viewport={{ once: true }} transition={{ duration: .4, delay: .2 }}><span className="rsvp-contact-icon" aria-hidden="true">☎</span><span className="rsvp-contact-copy"><small>CALL</small><strong>+91 77377 71037</strong></span><span className="rsvp-contact-arrow" aria-hidden="true">↗</span></motion.a>
              <motion.a className="rsvp-whatsapp" href="https://wa.me/919664498007" target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -2, scale: 1.015 }} whileTap={{ scale: .98 }} viewport={{ once: true }} transition={{ duration: .4, delay: .28 }}><span aria-hidden="true">◉</span> CONFIRM ON WHATSAPP <span aria-hidden="true">↗</span></motion.a>
            </motion.div>
          </motion.div>
          <div>❧ ✧ ❧</div>
        </footer>
      </div>
    </section>
  );
}
