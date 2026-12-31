import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  Building2,
  Camera,
  Car,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Droplets,
  ExternalLink,
  House,
  Leaf,
  LockKeyhole,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Quote,
  ShieldCheck,
  Shirt,
  Sparkles,
  Users,
  Wifi,
  Wind,
  X,
  type LucideIcon,
} from 'lucide-react';

const PHONE_DISPLAY = '0326 4417575';
const PHONE_LINK = '03264417575';
const WHATSAPP_NUMBER = '923264417575';
const ADDRESS = 'Gardee Building, 151 Napier Rd, near Anarkali Bazar, Anarkali Bazaar Garhi Shahu, Lahore, 54000';
const MAPS_URL = 'https://www.google.com/maps/dir/?api=1&destination=Gardee+Building,+151+Napier+Rd,+near+Anarkali+Bazar,+Anarkali+Bazaar+Garhi+Shahu,+Lahore,+54000';
const MAP_EMBED_URL = 'https://maps.google.com/maps?q=Gardee+Building,+151+Napier+Rd,+near+Anarkali+Bazar,+Anarkali+Bazaar+Garhi+Shahu,+Lahore,+54000&output=embed';
const ROOM_IMAGE_BASE_URL = 'https://royal-living-girls-hostel.netlify.app';

type RoomType = 'Cubicle Room' | 'Biseater Room with AC' | 'Triseater Room with AC' | 'Biseater Room with Washroom';

type GalleryImage = {
  src: string;
  alt: string;
  title: RoomType;
};

type InteriorImage = {
  src: string;
  alt: string;
  caption: string;
};

type Room = {
  title: RoomType;
  description: string;
  photos: string[];
  alt: string;
};

type Facility = {
  icon: LucideIcon;
  title: string;
  description: string;
};

type FaqItem = {
  question: string;
  answer: string;
};

const rooms: Room[] = [
  { title: 'Cubicle Room', description: 'A thoughtfully arranged room with practical storage, warm details and a comfortable place to settle into your daily rhythm.', photos: [`${ROOM_IMAGE_BASE_URL}/cubicle-room-1.jpg`, `${ROOM_IMAGE_BASE_URL}/cubicle-room-2.jpg`], alt: 'Cubicle room with a bed, storage and warm interior details' },
  { title: 'Biseater Room with AC', description: 'A bright two-person room with clean lines, comfortable beds and a cool, welcoming atmosphere.', photos: [`${ROOM_IMAGE_BASE_URL}/biseater-ac-.jpg`], alt: 'Biseater room with air conditioning and two beds' },
  { title: 'Biseater Room with Washroom', description: 'A comfortable two-person room with an adjoining washroom and the calm, cared-for feel of Royal Living.', photos: [`${ROOM_IMAGE_BASE_URL}/biseater-with-washroom-.jpg`], alt: 'Biseater room with an adjoining washroom' },
  { title: 'Triseater Room with AC', description: 'A spacious three-person room with generous floor space, natural light and considered shared living.', photos: [`${ROOM_IMAGE_BASE_URL}/triseater-ac-.jpg`], alt: 'Triseater room with air conditioning and three beds' },
];

const galleryImages: GalleryImage[] = [
  { src: `${ROOM_IMAGE_BASE_URL}/cubicle-room-1.jpg`, alt: 'Cubicle room with a bed, storage and warm interior details', title: 'Cubicle Room' },
  { src: `${ROOM_IMAGE_BASE_URL}/cubicle-room-2.jpg`, alt: 'Cubicle room with a bed, storage and warm interior details', title: 'Cubicle Room' },
  { src: `${ROOM_IMAGE_BASE_URL}/biseater-ac-.jpg`, alt: 'Biseater room with air conditioning and two beds', title: 'Biseater Room with AC' },
  { src: `${ROOM_IMAGE_BASE_URL}/biseater-with-washroom-.jpg`, alt: 'Biseater room with an adjoining washroom', title: 'Biseater Room with Washroom' },
  { src: `${ROOM_IMAGE_BASE_URL}/triseater-ac-.jpg`, alt: 'Triseater room with air conditioning and three beds', title: 'Triseater Room with AC' },
];

const interiorImages: InteriorImage[] = [
  { src: '/IMG-20261230-WA0163.jpg', alt: 'Green corner with layered indoor plants', caption: 'Green Corner' },
  { src: '/IMG-20261230-WA0168.jpg', alt: 'Warmly lit Royal Living corridor', caption: 'Corridor' },
  { src: '/IMG-20261230-WA0169.jpg', alt: 'Plant wall with leafy details and natural light', caption: 'Plant Wall' },
];

const facilities: Facility[] = [
  { icon: Wifi, title: 'Free Wi-Fi', description: 'Stay connected for study, work and everyday life.' },
  { icon: Droplets, title: 'Filtered drinking water', description: 'Fresh, filtered water is available on site.' },
  { icon: Bath, title: 'Geyser hot water', description: 'Reliable hot water for comfortable bathing.' },
  { icon: BedDouble, title: 'Comfortable beds', description: 'Well-kept beds designed for a good night’s rest.' },
  { icon: Sparkles, title: 'Clean mattresses', description: 'A clean, considered place to settle into.' },
  { icon: ShieldCheck, title: '24/7 security', description: 'A secure environment you can feel at ease in.' },
  { icon: Shirt, title: 'Laundry area', description: 'A practical washing area for everyday needs.' },
  { icon: Car, title: 'Dedicated parking', description: 'Convenient on-site parking space.' },
  { icon: Wind, title: 'Proper ventilation', description: 'Rooms and shared spaces designed to breathe.' },
  { icon: Leaf, title: 'Peaceful living', description: 'A calm atmosphere in the heart of Lahore.' },
  { icon: Users, title: 'Well-kept common areas', description: 'Comfortable spaces to relax and connect.' },
  { icon: Building2, title: 'Daily cleaning service', description: 'Clean, hygienic surroundings maintained daily.' },
];

const faqItems: FaqItem[] = [
  { question: 'How can I learn about room rates?', answer: 'Please contact the hostel for current room rates and availability.' },
  { question: 'What room options are available?', answer: 'We offer cubicle, biseater and triseater room options, including rooms with air conditioning and an adjoining washroom.' },
  { question: 'Is filtered drinking water available?', answer: 'Yes. Filtered drinking water is available for residents.' },
  { question: 'Is hot water available for bathing?', answer: 'Yes. Geyser hot water is available for bathing.' },
  { question: 'Is Wi-Fi available?', answer: 'Yes. Free Wi-Fi is listed among the hostel facilities.' },
  { question: 'How can I book a room?', answer: 'Send an inquiry through the form below and it will open a prepared WhatsApp message for the hostel.' },
  { question: 'Where is the hostel located?', answer: ADDRESS + '.' },
  { question: 'How can I contact the hostel?', answer: `Call or WhatsApp ${PHONE_DISPLAY}.` },
];

function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [roomType, setRoomType] = useState<RoomType>('Cubicle Room');
  const [formMessage, setFormMessage] = useState<string>('');

  useEffect(() => {
    document.title = 'Royal Living Girls Hostel | Old Anarkali, Lahore';
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const scrollToContact = (selectedRoom?: RoomType): void => {
    if (selectedRoom) setRoomType(selectedRoom);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openWhatsApp = (message: string): void => {
    window.open(createWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const fullName = String(formData.get('fullName') ?? '').trim();
    const phone = String(formData.get('phone') ?? '').trim();
    const selectedRoom = String(formData.get('roomType') ?? roomType).trim();
    const questions = String(formData.get('questions') ?? '').trim();

    if (!fullName || !phone) {
      setFormMessage('Please add your name and phone number to continue.');
      return;
    }

    const message = [
      'Hello, I am interested in a room at Royal Living Girls Hostel.',
      `Name: ${fullName}`,
      `Phone: ${phone}`,
      `Room Type: ${selectedRoom}`,
      ...(questions ? [`Questions or requirements: ${questions}`] : []),
    ].join('\n');

    setFormMessage('Your inquiry is ready. WhatsApp is opening now.');
    openWhatsApp(message);
  };

  const selectedImage = lightboxIndex === null ? null : galleryImages[lightboxIndex];

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Royal Living Girls Hostel home">
          <span className="brand-mark"><House size={18} strokeWidth={1.8} /></span>
          <span>
            <strong>Royal Living</strong>
            <small>Girls Hostel · Lahore</small>
          </span>
        </a>
        <nav className={`desktop-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {['home', 'about', 'facilities', 'rooms', 'gallery', 'reviews', 'contact'].map((item) => (
            <a key={item} href={`#${item}`} onClick={() => setMobileMenuOpen(false)}>{item === 'rooms' ? 'Rooms' : item === 'about' ? 'About Us' : item[0].toUpperCase() + item.slice(1)}</a>
          ))}
          <button className="header-book" onClick={() => { setMobileMenuOpen(false); scrollToContact(); }}>Book now <ArrowUpRight size={16} /></button>
        </nav>
        <button className="mobile-toggle" aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMobileMenuOpen((open) => !open)}>
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-photo" />
          <div className="hero-grain" />
          <div className="hero-content page-width">
            <p className="eyebrow light-eyebrow"><span /> Old Anarkali · Lahore</p>
            <h1>A safe, comfortable<br /><em>& premium</em> living<br />experience.</h1>
            <p className="hero-copy">A thoughtfully maintained girls hostel for peaceful everyday living, close to the energy of Lahore and the familiarity of home.</p>
            <div className="hero-actions">
              <button className="button button-gold" onClick={() => scrollToContact()}>Enquire about a room <ArrowUpRight size={18} /></button>
              <a className="text-link light-link" href="#gallery">Explore the spaces <ChevronRight size={16} /></a>
            </div>
            <div className="hero-note"><LockKeyhole size={16} /> A welcoming space for women in Lahore</div>
          </div>
          <div className="hero-rating">
            <span className="rating-stars">★★★★★</span>
            <span><strong>5.0</strong> · 5 reviews</span>
            <small>Google listing</small>
          </div>
          <a href="#about" className="scroll-cue"><span /> Scroll to discover</a>
        </section>

        <section className="intro-strip" aria-labelledby="step-inside-heading">
          <div className="page-width intro-sign">
            <div className="intro-sign-heading"><h2 id="step-inside-heading">Step Inside Royal <em>Living</em></h2><p>Our interior, designed to feel calm, secure and like home.</p></div>
            <div className="intro-sign-image"><img src="/IMG-20261230-WA0162.jpg" alt="Golden RL Royal Living Girls Hostel sign board" /></div>
          </div>
          <div className="page-width intro-grid">
            <p className="overline">01 / A place to arrive</p>
            <p className="intro-statement">A calm, cared-for base in the middle of Lahore — made for better mornings, easier routines and a little more peace.</p>
            <div className="intro-address"><MapPin size={18} /><span>{ADDRESS}</span></div>
          </div>
        </section>

        <section className="section page-width about-section reveal-on-scroll" id="about">
          <div className="section-heading split-heading">
            <div><p className="eyebrow"><span /> About Royal Living</p><h2>More than a room.<br /><em>A place to feel settled.</em></h2></div>
            <p className="section-lead">Royal Living Girls Hostel is a comfortable, secure and thoughtfully maintained home base in Old Anarkali. Everything here is shaped around the small details that make everyday living feel easier.</p>
          </div>
          <div className="about-grid">
            <div className="about-image image-frame large-frame"><img src="/IMG-20261230-WA0164.jpg" alt="Clean Royal Living room with beds, storage and warm lighting" loading="lazy" /><span className="image-stamp">Royal<br /><small>Living</small></span></div>
            <div className="about-details">
              <div className="detail-row"><span className="detail-number">01</span><div><h3>Comfort with intention</h3><p>Clean rooms, comfortable beds, thoughtful storage and spaces that make it easy to settle into your routine.</p></div></div>
              <div className="detail-row"><span className="detail-number">02</span><div><h3>Peace of mind, every day</h3><p>A safe and secure environment, with the essentials you need close at hand and a team that cares about the details.</p></div></div>
              <div className="detail-row"><span className="detail-number">03</span><div><h3>In the heart of the city</h3><p>Conveniently located near Anarkali Bazaar, with Lahore’s cafés, study spots and everyday life within reach.</p></div></div>
              <a href="#facilities" className="text-link dark-link">See what’s included <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="section facilities-section reveal-on-scroll" id="facilities">
          <div className="page-width">
            <div className="section-heading centered-heading"><p className="eyebrow"><span /> The Royal Living standard</p><h2>Everything you need,<br /><em>beautifully considered.</em></h2><p className="section-lead">The essentials that help you focus on what matters, with a little extra care in the everyday details.</p></div>
            <div className="facility-grid">{facilities.map(({ icon: Icon, title, description }) => <div className="facility-card" key={title}><Icon size={22} strokeWidth={1.7} /><h3>{title}</h3><p>{description}</p></div>)}</div>
          </div>
        </section>

        <section className="rates-banner page-width reveal-on-scroll" aria-label="Room rate banner"><div className="rates-banner-inner"><span className="rates-banner-kicker">A considered stay in Lahore</span><strong>Rates Starting From PKR 16,500 Per Month</strong><span className="rates-banner-detail">Ask about current room availability</span></div></section>

        <section className="section rooms-section page-width reveal-on-scroll" id="rooms">
          <div className="section-heading split-heading"><div><p className="eyebrow"><span /> Rooms & stays</p><h2>Your room,<br /><em>your rhythm.</em></h2></div><p className="section-lead">Explore the room types at Royal Living. Each one is arranged to feel clean, calm and comfortable from the moment you arrive.</p></div>
          <div className="room-feature-list">{rooms.map((room, index) => <article className="room-feature-card" key={room.title}><div className={`room-feature-media ${room.photos.length > 1 ? 'room-feature-media-double' : ''}`}>{room.photos.map((photo, photoIndex) => <img key={photo} src={photo} alt={photoIndex === 0 ? room.alt : `${room.title} interior detail`} loading="lazy" />)}</div><div className="room-feature-content"><p className="room-feature-index">0{index + 1} / ROOM TYPE</p><h3>{room.title}</h3><p>{room.description}</p><button className="button button-dark" onClick={() => scrollToContact(room.title)}>Enquire about this room <ArrowUpRight size={17} /></button></div></article>)}</div>
        </section>

        <section className="section gallery-section interior-section reveal-on-scroll" aria-labelledby="inside-heading">
          <div className="page-width">
            <div className="section-heading centered-heading"><p className="eyebrow"><span /> The details within</p><h2 id="inside-heading">A Look <em>Inside</em></h2><p className="section-lead">Take a closer look at the thoughtful spaces that make Royal Living feel like home.</p></div>
            <div className="interior-gallery">{interiorImages.map((image) => <figure className="interior-item" key={image.caption}><img src={image.src} alt={image.alt} loading="lazy" /><figcaption className="interior-caption"><small>Royal Living</small><strong>{image.caption}</strong></figcaption></figure>)}</div>
          </div>
        </section>

        <section className="section gallery-section reveal-on-scroll" id="gallery">
          <div className="page-width">
            <div className="section-heading split-heading"><div><p className="eyebrow"><span /> A look around</p><h2>Rooms with<br /><em>a sense of calm.</em></h2></div><div><p className="section-lead">Take a closer look at all five room photographs at Royal Living. Tap any image to see it in full.</p><span className="gallery-count"><Camera size={15} /> 5 original room photos</span></div></div>
            <div className="gallery-grid room-gallery-grid">{galleryImages.map((image, index) => <button className={`gallery-item gallery-item-${index + 1}`} key={`${image.src}-${index}`} onClick={() => setLightboxIndex(index)} aria-label={`Open ${image.title} photo`}><img src={image.src} alt={image.alt} loading="lazy" /><span className="gallery-overlay"><small>Room</small><strong>{image.title}</strong><ArrowUpRight size={16} /></span></button>)}</div>
          </div>
        </section>

        <section className="section reviews-section page-width reveal-on-scroll" id="reviews">
          <div className="reviews-intro"><p className="eyebrow"><span /> From our listing</p><h2>A stay that feels<br /><em>easy to recommend.</em></h2><div className="review-score"><strong>5.0</strong><span className="rating-stars">★★★★★</span><small>5 reviews on Google</small></div><p className="review-note">Review text was not included in the supplied materials. These cards are reserved for original resident feedback.</p></div>
          <div className="review-cards"><article className="review-card"><div className="review-card-header"><div><strong>Name placeholder</strong><small>Resident review</small></div><span className="review-stars">★★★★★</span></div><Quote size={25} /><p>Review text placeholder — add the resident’s genuine feedback here.</p></article><article className="review-card warm-card"><div className="review-card-header"><div><strong>Name placeholder</strong><small>Resident review</small></div><span className="review-stars">★★★★★</span></div><Quote size={25} /><p>Review text placeholder — add the resident’s genuine feedback here.</p></article><article className="review-card"><div className="review-card-header"><div><strong>Name placeholder</strong><small>Resident review</small></div><span className="review-stars">★★★★★</span></div><Quote size={25} /><p>Review text placeholder — add the resident’s genuine feedback here.</p></article></div>
        </section>

        <section className="section location-section reveal-on-scroll" id="contact">
          <div className="page-width location-grid">
            <div className="location-copy"><p className="eyebrow"><span /> Find your way here</p><h2>Close to what<br /><em>matters.</em></h2><p className="section-lead">Come see the space, ask your questions and find the room that feels right for your next chapter.</p><div className="address-card"><div className="address-icon"><MapPin size={20} /></div><div><small>Our address</small><p>{ADDRESS}</p></div></div><div className="contact-actions"><a className="button button-gold" href={`tel:${PHONE_LINK}`}><Phone size={17} /> Call {PHONE_DISPLAY}</a><button className="button button-dark" onClick={() => openWhatsApp('Assalam-o-Alaikum, I would like to know more about Royal Living Girls Hostel.') }><MessageCircle size={17} /> WhatsApp us</button></div><a className="directions-link" href={MAPS_URL} target="_blank" rel="noreferrer"><Navigation size={16} /> Get directions in Google Maps <ExternalLink size={14} /></a></div>
            <div className="map-wrap"><iframe title="Royal Living Girls Hostel location" src={MAP_EMBED_URL} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a className="map-open-link" href={MAPS_URL} target="_blank" rel="noreferrer" aria-label="Open map directions" /><div className="map-label"><span className="map-dot" /><div><strong>Royal Living Girls Hostel</strong><small>{ADDRESS}</small></div><a href={MAPS_URL} target="_blank" rel="noreferrer" aria-label="Open map directions"><ArrowUpRight size={18} /></a></div></div>
          </div>
          <div className="page-width booking-card">
            <div className="booking-copy"><p className="eyebrow"><span /> Start your inquiry</p><h3>Let’s find the right<br /><em>room for you.</em></h3><p>Share a few details and we’ll prepare your inquiry for WhatsApp, so the conversation can begin easily.</p><div className="booking-points"><span><Check size={15} /> No commitment</span><span><Clock3 size={15} /> Quick response</span></div></div>
            <form className="booking-form" onSubmit={handleSubmit}>
              <div className="form-row"><label>Name<input name="fullName" type="text" placeholder="Your full name" required /></label><label>Phone Number<input name="phone" type="tel" placeholder="03xx xxxxxxx" required /></label></div>
              <label>Select Room Type<select name="roomType" value={roomType} onChange={(event) => setRoomType(event.target.value as RoomType)}><option>Cubicle Room</option><option>Biseater Room with AC</option><option>Triseater Room with AC</option><option>Biseater Room with Washroom</option></select></label>
              <label>Questions or special requirements<textarea name="questions" rows={3} placeholder="Tell us anything you would like to know..." /></label>
              <button className="button button-gold" type="submit">Submit booking inquiry <ArrowUpRight size={17} /></button>
              {formMessage && <p className="form-message" role="status">{formMessage}</p>}
            </form>
          </div>
        </section>

        <section className="section faq-section page-width reveal-on-scroll" id="faq"><div className="section-heading centered-heading"><p className="eyebrow"><span /> Good to know</p><h2>Questions, <em>answered.</em></h2></div><div className="faq-list">{faqItems.map((item, index) => <div className={`faq-item ${activeFaq === index ? 'active' : ''}`} key={item.question}><button onClick={() => setActiveFaq(activeFaq === index ? null : index)} aria-expanded={activeFaq === index}><span>{item.question}</span><ChevronDown size={18} /></button>{activeFaq === index && <div className="faq-answer"><p>{item.answer}</p></div>}</div>)}</div></section>

        <section className="closing-cta reveal-on-scroll"><div className="page-width closing-inner"><div><p className="eyebrow light-eyebrow"><span /> Your next chapter</p><h2>Make room for<br /><em>better living.</em></h2></div><button className="button button-gold" onClick={() => scrollToContact()}>Start your inquiry <ArrowUpRight size={18} /></button></div></section>
      </main>

      <footer className="site-footer"><div className="page-width footer-grid"><div className="footer-brand"><a className="brand footer-brand-link" href="#home"><span className="brand-mark"><House size={18} strokeWidth={1.8} /></span><span><strong>Royal Living</strong><small>Girls Hostel · Lahore</small></span></a><p>A comfortable, secure and considered place to live in Old Anarkali.</p></div><div className="footer-links"><small>Explore</small><a href="#about">About us</a><a href="#rooms">Rooms</a><a href="#gallery">Gallery</a><a href="#faq">FAQs</a></div><div className="footer-links"><small>Contact</small><a href={`tel:${PHONE_LINK}`}><Phone size={14} /> {PHONE_DISPLAY}</a><a href={createWhatsAppUrl('Assalam-o-Alaikum, I would like to know more about Royal Living Girls Hostel.')} target="_blank" rel="noreferrer"><MessageCircle size={14} /> WhatsApp</a><a href={MAPS_URL} target="_blank" rel="noreferrer"><MapPin size={14} /> Get directions</a></div></div><div className="page-width footer-bottom"><span>© {new Date().getFullYear()} Royal Living Girls Hostel</span><span>{ADDRESS}</span></div></footer>

      <a className="floating-whatsapp" href={createWhatsAppUrl('Assalam-o-Alaikum, I would like to know more about Royal Living Girls Hostel.')} target="_blank" rel="noreferrer" aria-label="Chat with Royal Living Girls Hostel on WhatsApp"><MessageCircle size={23} /><span>Chat with us</span></a>

      {selectedImage && lightboxIndex !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo preview" onClick={() => setLightboxIndex(null)}><button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close photo preview"><X size={22} /></button><button className="lightbox-arrow lightbox-prev" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length); }} aria-label="Previous photo"><ChevronRight size={24} /></button><div className="lightbox-content" onClick={(event) => event.stopPropagation()}><img src={selectedImage.src} alt={selectedImage.alt} /><div><small>Room</small><strong>{selectedImage.title}</strong></div></div><button className="lightbox-arrow lightbox-next" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % galleryImages.length); }} aria-label="Next photo"><ChevronRight size={24} /></button></div>}
    </div>
  );
}

export default App;
