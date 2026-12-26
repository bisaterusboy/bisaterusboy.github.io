import { useState } from 'react';
import "../assets/css/priceList.css";
import '../assets/css/PathnetSlider.css';
import Pricelist from './Pricelist';
// partner kami 1
import logo1 from "../assets/img/partner/apjii.png";
import logo2 from "../assets/img/partner/hsp.png";
import logo3 from "../assets/img/partner/mikrotik.png";
import logo4 from "../assets/img/partner/ntt.png";
import logo5 from "../assets/img/partner/mvnet.png";
import logo6 from "../assets/img/partner/tis.png";
import logo7 from "../assets/img/partner/cyberplus.png";
import logo8 from "../assets/img/partner/Komdigi.png";
import logo9 from "../assets/img/partner/diskominfo.jpg";
import logo10 from "../assets/img/partner/iforte.png";
import logo11 from "../assets/img/partner/lintasarta.png";

// partner kami 2
import logoa from "../assets/img/partner/djp.png";
import logob from "../assets/img/partner/kingpolah.png";
import logoc from "../assets/img/partner/Ditpolairud.png";
import logod from "../assets/img/partner/easynet.png";
import logoe from "../assets/img/partner/ionet.png";
import logof from "../assets/img/partner/pulsanet.png";
import logog from "../assets/img/partner/Wifique.png";
import logoh from "../assets/img/partner/polytama.png";
import logoi from "../assets/img/partner/Devan.png";
import logoj from "../assets/img/partner/rsud.png";
import logok from "../assets/img/partner/fanet.png";

// partner kami 3
import logo1a from "../assets/img/partner/Setda.png";
import logo1b from "../assets/img/partner/pptr.png";
import logo1c from "../assets/img/partner/smr.png";
import logo1d from "../assets/img/partner/thc.png";
import logo1e from "../assets/img/partner/DPUPR.jpg";
import logo1f from "../assets/img/partner/grahasudirman.png";
import logo1g from "../assets/img/partner/Puskesmas.png";
import logo1h from "../assets/img/partner/dadap.png";
import logo1i from "../assets/img/partner/disduk.png";
import logo1j from "../assets/img/partner/kejaksaan.png";

// Assets/img logos
import eslog1 from "../assets/img/classic.png";
import eslog2 from "../assets/img/bronze.png";
import eslog3 from "../assets/img/silver.png";
import eslog4 from "../assets/img/gold.png";

// logo untuk layanan kami
import imgInternet from "../assets/img/layanan/internet1.jpg";
import imgInternet2 from "../assets/img/layanan/internet2.jpg";
import imgInternet3 from "../assets/img/layanan/internet3.jpg";
import imgCctv from "../assets/img/layanan/cctv1.jpg";
import imgCctv2 from "../assets/img/layanan/cctv2.png";
import imgCctv3 from "../assets/img/layanan/cctv3.jpg";
import imgKonsultan from "../assets/img/layanan/solution1.jpg";
import imgKonsultan2 from "../assets/img/layanan/solution2.jpg";
import imgKonsultan3 from "../assets/img/layanan/solution3.jpg";


// Icon Component with fallback
const Icon = ({ iconClass, size = "fs-6" }) => {
  return (
    <i 
      className={`${iconClass} ${size}`} 
      style={{ 
        display: 'inline-block',
        verticalAlign: 'middle'
      }}
      title={iconClass.replace('bi bi-', '')}
    />
  );
};

function Units() {
  const [addressQuery, setAddressQuery] = useState('');
  const [coverageStatus, setCoverageStatus] = useState('');
  const [checking, setChecking] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleCoverageCheck = (event) => {
    event.preventDefault();
    const trimmedQuery = addressQuery.trim();
    if (!trimmedQuery) {
      setCoverageStatus('Masukkan alamat lengkap Anda terlebih dahulu.');
      return;
    }
    setChecking(true);
    setCoverageStatus('');
    setTimeout(() => {
      setCoverageStatus('Layanan tersedia di area Anda. Silakan pilih paket di bawah ini!');
      setChecking(false);
    }, 900);
  };

  // --- About Section ---
  const aboutFeatures = [
    {
      icon: "bi bi-speedometer2",
      title: "Kecepatan Tinggi",
      description: "Menggunakan teknologi fiber optic terdepan untuk kecepatan internet yang stabil dan cepat",
      color: "primary"
    },
    {
      icon: "bi bi-shield-check",
      title: "Keamanan Terjamin",
      description: "Sistem keamanan jaringan tingkat enterprise dengan monitoring 24/7",
      color: "secondary"
    },
    {
      icon: "bi bi-headset",
      title: "Support 24/7",
      description: "Tim support profesional siap membantu Anda kapan saja dengan response time cepat",
      color: "accent"
    },
    {
      icon: "bi bi-graph-up-arrow",
      title: "Monitoring Real-time",
      description: "Sistem monitoring PRTG untuk memastikan kualitas layanan tetap optimal",
      color: "primary"
    }
  ];

  // --- FAQ ---------
    const faqs = [
    {
      question: "Bagaimana cara berlangganan internet Mitracom?",
      answer: "Pilih paket internet yang sesuai dengan kebutuhan Anda, lalu klik tombol Pesan Sekarang. Anda akan diarahkan ke WhatsApp admin Mitracom untuk melanjutkan pendaftaran. Admin kami akan membantu proses pendaftaran hingga pemasangan dan aktivasi internet selesai.",
    },
    {
      question: "Apakah layanan internet Mitracom tersedia di semua wilayah?",
      answer: "Saat ini, layanan internet Mitracom tersedia di wilayah Indramayu dan sekitarnya. Namun, ketersediaan jaringan bergantung pada lokasi Anda. Silakan hubungi admin kami untuk memastikan apakah jaringan Mitracom sudah tersedia di alamat Anda.",
    },
    {
      question: "Apakah biaya pemasangan internet gratis?",
      answer: "Ya, biaya instalasi awal gratis sesuai ketentuan yang berlaku. Untuk mengetahui informasi lebih lanjut mengenai pemasangan, silakan hubungi admin Mitracom.",
    },
    {
      question: "Bagaimana cara membayar tagihan internet Mitracom?",
      answer: "Anda dapat membayar tagihan melalui aplikasi My Mitracom atau menggunakan metode pembayaran yang tersedia. Informasi pembayaran akan diberikan oleh admin Mitracom. Jika mengalami kesulitan saat melakukan pembayaran, silakan hubungi admin kami.",
    },
    {
      question: "Berapa lama proses pemasangan internet setelah pendaftaran?",
      answer: "Setelah pendaftaran dan pengecekan ketersediaan jaringan selesai, Mitracom akan segera menjadwalkan pemasangan internet di lokasi Anda. Admin kami akan menginformasikan jadwal pemasangan agar layanan dapat segera digunakan setelah proses instalasi dan aktivasi selesai.",
    },
    {
      question: "Apa yang harus dilakukan jika koneksi internet mengalami gangguan?",
      answer: "Jika internet Anda mengalami gangguan, silakan hubungi nomor layanan gangguan Mitracom. Sampaikan kendala yang dialami agar tim teknisi dapat membantu melakukan pengecekan dan penanganan.",
    },
    {
      question: "Bagaimana jika terjadi kesalahan pembayaran atau ingin mengajukan pengembalian dana?",
      answer: "Jika terjadi kesalahan pembayaran atau Anda ingin mengajukan pengembalian dana, silakan hubungi admin Mitracom dengan menyampaikan kendala dan informasi transaksi. Admin kami akan membantu memeriksa transaksi tersebut dan menginformasikan hasil pengecekan serta proses selanjutnya.",
    },
    {
      question: "Bagaimana cara menghubungi Customer Service Mitracom?",
      answer: "Anda dapat menghubungi Customer Service Mitracom melalui WhatsApp resmi yang tersedia di website. Tim kami siap membantu menjawab pertanyaan seputar paket internet, pendaftaran, pembayaran, maupun layanan Mitracom lainnya.",
    },
  ];

  // --- Services Section ---
  const services = [
   {
    title: "Internet Home & Business",
    description: "Paket internet Terjangkau, cepat dan stabil untuk bisnis.",
    icon: "bi bi-wifi",
    color: "primary",
    image: imgInternet,
    images: [imgInternet, imgInternet2, imgInternet3]
  },
  {
    title: "CCTV & Security",
    description: "Instalasi dan maintenance CCTV serta layanan CCTV Security.",
    icon: "bi bi-camera-video",
    color: "primary",
    image: imgCctv,
    images: [imgCctv, imgCctv2, imgCctv3]
  },
  {
    title: "IT Solution & Konsultasi",
    description: "Solusi IT, konsultasi, dan pengembangan sistem sesuai kebutuhan.",
    icon: "bi bi-lightbulb",
    color: "secondary",
    image: imgKonsultan,
    images: [imgKonsultan, imgKonsultan2, imgKonsultan3]
  },

  ];

  // --- Portfolio Section ---
  const packages = [
    {
      id: 1,
      name: 'CLASSIC',//nama layanan
      logo: 'a',
      price: '20 Mbps',
      speed: 'Speed up to',//kecepatan layanan
      features: [
        'Home Broadband',
        'Up To 20 Mbps',
        'Tanpa FUP',
        'Unlimited Download',
        'Unlimited Upload',
        'S&K Berlaku'
      ],
      whatsapp: 'https://wa.me/6287727999117?text=Hallo, saya tertarik ingin memesan layanan Classic',
      color: 'secondary',
      popular: false
    },
    {
      id: 2,
      name: '',//nama layanan
      logo: 'b',
      price: 'Rp. 165.000,-',
      speed: '',//kecepatan layanan
      features: [
        'Home Broadband',
        'Up To 30 Mbps',
        'Tanpa FUP',
        'Unlimited Download',
        'Unlimited Upload',
        'S&K Berlaku'
      ],
      whatsapp: 'https://wa.me/6287727999117?text=Hallo, saya tertarik ingin memesan layanan Bronze',
      color: 'secondary',
      popular: false
    },
    {
      id: 3,
      name: '', //nama layanan
      logo: 'c',
      price: 'Rp. 199.000,-',
      speed: '',//kecepatan layanan
      features: [
        'Home Broadband',
        'Up To 50 Mbps',
        'Tanpa FUP',
        'Unlimited Download',
        'Unlimited Upload',
        'S&K Berlaku'
      ],
      whatsapp: 'https://wa.me/6287727999117?text=Hallo, saya tertarik ingin memesan layanan Silver',
      color: 'accent',
      popular: false
    },
    {
      id: 4,
      name: '',//nama layanan
      logo: 'd',
      price: 'Rp. 249.000',
      speed: '',//kecepatan layanan
      features: [
        'Home Broadband',
        'Up To 100 Mbps',
        'Tanpa FUP',
        'Unlimited Download',
        'Unlimited Upload',
        'S&K Berlaku'
      ],
      whatsapp: 'https://wa.me/6287727999117?text=Hallo, saya tertarik ingin memesan layanan Gold',
      color: 'secondary',
      popular: false
    }
  ];

  // --- Contact Section ---
  const contactInfo = [
    {
      icon: "bi bi-geo-alt",
      title: "Alamat",
      content: "Jl. Raya Indramayu - Cirebon No. 123, Indramayu, Jawa Barat",
      color: "primary"
    },
    {
      icon: "bi bi-telephone",
      title: "Telepon",
      content: "+62 822-6060-1982",
      link: "tel:+6282260601982",
      color: "secondary"
    },
    {
      icon: "bi bi-envelope",
      title: "Email",
      content: "info@mitracom.id",
      link: "mailto:info@mitracom.id",
      color: "accent"
    },
    {
      icon: "bi bi-clock",
      title: "Jam Operasional",
      content: "Senin - Minggu: 08:00 - 22:00 WIB",
      color: "primary"
    }
  ];

  // --- Utilitas Color Class ---
  const getColorClass = (color) => {
    switch (color) {
      case 'primary':
        return 'text-primary-custom';
      case 'secondary':
        return 'text-secondary-custom';
      case 'accent':
        return 'text-accent-custom';
      default:
        return 'text-primary-custom';
    }
  };

  const getBgClass = (color) => {
    switch (color) {
      case 'primary':
        return 'bg-primary-custom';
      case 'secondary':
        return 'bg-secondary-custom';
      case 'accent':
        return 'bg-accent-custom';
      default:
        return 'bg-primary-custom';
    }
  };

	const logos = [
		{ id: 1, name: '', url: logo1 },
		{ id: 2, name: '', url: logo2 },
		{ id: 3, name: '', url: logo3 },
		{ id: 4, name: '', url: logo4 },
		{ id: 5, name: '', url: logo5 },
    { id: 6, name: '', url: logo6 },
    { id: 7, name: '', url: logo7 },
    { id: 8, name: '', url: logo8 },
    { id: 9, name: '', url: logo9 },
    { id: 10, name: '', url: logo10 },
    { id: 11, name: '', url: logo11 },
	]

	const rowItems = [...logos, ...logos, ...logos ] // duplicate for seamless loop

  const logos1 = [
		{ id: 1, name: '', url: logoa },
		{ id: 2, name: '', url: logob },
		{ id: 3, name: '', url: logoc },
		{ id: 4, name: '', url: logod },
		{ id: 5, name: '', url: logoe },
    { id: 6, name: '', url: logof },
    { id: 7, name: '', url: logog },
    { id: 8, name: '', url: logoh },
    { id: 9, name: '', url: logoi },
    { id: 10, name: '', url: logoj },
    { id: 11, name: '', url: logok },
	]

	const rowItems1 = [...logos1, ...logos1, ...logos1 ] // duplicate for seamless loop

  const logos3 = [
		{ id: 1, name: '', url: logo1a },
		{ id: 2, name: '', url: logo1b },
		{ id: 3, name: '', url: logo1c },
		{ id: 4, name: '', url: logo1d },
		{ id: 5, name: '', url: logo1e },
    { id: 6, name: '', url: logo1f },
    { id: 7, name: '', url: logo1g },
    { id: 8, name: '', url: logo1h },
    { id: 9, name: '', url: logo1i },
    { id: 10, name: '', url: logo1j },
	]

	const rowItems3 = [...logos3, ...logos3, ...logos3 ] // duplicate for seamless loop

  return (
    <div className="wrapper" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <section id="plans" className="pt-5 pb-0">
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="section-title">Paket Internet</h2>
            <p className="section-subtitle">Home Broadband</p>
          </div>
        </div>
        <Pricelist />
      </section>


      

      {/* Services Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="text-center mb-4">
            <h2 className="section-title">Layanan Kami</h2>
            <p className="section-subtitle">Kami menghadirkan produk dan jasa unggulan yang dirancang khusus untuk memenuhi kebutuhan anda</p>
          </div>

        <div className="row g-4">
          {services.map((srv, idx) => (
            <div key={idx} className="col-md-4">
              <div className="card h-100 border-0 shadow-sm service-card"
                style={{
                  minHeight: '280px',
                  background: '#d5eff7ff',
                  color: '#9e1d1dff',
                  transition: 'transform 0.2s, box-shadow 0.5s',
                  boxShadow: '0 8px 32px 0 rgba(31,38,135,0.18)'
                }}
                onMouseOver={e => {
                  e.currentTarget.style.transform = 'translateY(-8px) scale(1.03)';
                  e.currentTarget.style.boxShadow = '0 16px 40px 0 rgba(31,38,135,0.28)';
                }}
                onMouseOut={e => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(31,38,135,0.18)';
                }}
              >
                <div className={` mb-3 d-flex align-items-center justify-content-center`} style={{ 
                  gap: '8px', padding: '8px', borderRadius: '12px', 
                  // boxShadow: '0 4px 12px rgba(0,0,0,0.15)' 
                  }}>
                  {(srv.images || [srv.image, srv.image, srv.image]).map((img, i) => (
                    <div key={i} className="d-inline-block" style={{ width: '100px', height: '120px', borderRadius: '12px', overflow: 'hidden' }}>
                      <img src={img} alt={`${srv.title} ${i+1}`} className="img-fluid" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
                <h4 className="fw-bold mb-2" style={{ color: '#000000ff', fontSize: '1.35rem', letterSpacing: '1px' }}>{srv.title}</h4>
                <p className="mb-2" style={{ color: '#000000ff', fontSize: '1.08rem' }}>{srv.description}</p>
                <div className="mt-3">
                  <span className="badge bg-warning" style={{ fontSize: '0.95rem', padding: '0.5em 1em', background: 'var(--primary-color)', color: '#fff', borderRadius: '12px' }}>
                    <a href="/business" style={{textDecoration: 'none'}}>{srv.title.includes('Internet') && 'Home & Business'}</a>
                    <a href="/hardwaresoftware" style={{textDecoration: 'none'}}>{srv.title.includes('Komputer') && 'Hardware & Software'}</a>
                    <a href="/maintenanceinternet" style={{textDecoration: 'none'}}>{srv.title.includes('Maintenance') && 'Jaringan LAN/WiFi'}</a>
                    <a href="/kamera" style={{textDecoration: 'none'}}>{srv.title.includes('CCTV') && 'Keamanan & Hiburan'}</a>
                    <a href="/konsultan" style={{textDecoration: 'none'}}>{srv.title.includes('IT Solution') && 'Konsultasi & Pengembangan'}</a>
                    <a href="/webdesign" style={{textDecoration: 'none'}}>{srv.title === 'Web Design' && 'Desain Modern'}</a>
                    <a href="/aplikasiweb" style={{textDecoration: 'none'}}>{srv.title === 'Web Development' && 'Aplikasi Web'}</a>
                    <a href="/marketing" style={{textDecoration: 'none'}}>{srv.title === 'Marketing' && 'Promosi Online'}</a>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
      </section>

      {/* Partner Section */}
      <section className="pathnet py-5">
        <h2 className="section-heading text-center mb-4">PARTNER KAMI</h2>
        <div className="brand-rows">
          <div className="marquee" role="list" aria-label="logo marquee top">
            <div className="marquee__track">
              {rowItems.map((item, idx) => (
                <div key={`top-${item.id}-${idx}`} className="brand-slide" role="listitem">
                  <div className="client-card d-flex align-items-center justify-content-center">
                    <img src={item.url} alt={item.name} className="client-logo" loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="marquee marquee--reverse mt-3" role="list" aria-label="logo marquee center">
            <div className="marquee__track">
              {rowItems1.map((item, idx) => (
                <div key={`bottom-${item.id}-${idx}`} className="brand-slide" role="listitem">
                  <div className="client-card d-flex align-items-center justify-content-center">
                    <img src={item.url} alt={item.name} className="client-logo" loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="marquee" role="list" aria-label="logo marquee top">
            <div className="marquee__track">
              {rowItems3.map((item, idx) => (
                <div key={`top-${item.id}-${idx}`} className="brand-slide" role="listitem">
                  <div className="client-card d-flex align-items-center justify-content-center">
                    <img src={item.url} alt={item.name} className="client-logo" loading="lazy" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-5" style={{ backgroundColor: '#f8fafc' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span
              className="badge rounded-pill px-3 py-2 mb-2 fw-semibold"
              style={{
                backgroundColor: 'rgba(13, 110, 253, 0.1)',
                color: '#0d6efd',
                letterSpacing: '0.5px'
              }}
            >
              <Icon iconClass="bi bi-question-circle-fill" />
              <span className="ms-2">PUSAT BANTUAN</span>
            </span>
            <h2 className="fw-bold mb-2" style={{ color: '#0f172a' }}>
              Sering Ditanyakan (FAQ)
            </h2>
            <p className="text-secondary mb-0">
              Temukan jawaban cepat seputar pendaftaran, instalasi, pembayaran, dan layanan internet Mitracom.
            </p>
          </div>

          <div className="d-flex flex-column gap-3 mx-auto" style={{ maxWidth: '860px' }}>
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-4 overflow-hidden"
                  style={{
                    border: isOpen ? '1px solid #0d6efd' : '1px solid #e2e8f0',
                    boxShadow: isOpen
                      ? '0 10px 25px rgba(13, 110, 253, 0.08)'
                      : '0 2px 8px rgba(15, 23, 42, 0.04)',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <button
                    type="button"
                    className="w-100 btn text-start d-flex justify-content-between align-items-center px-4 py-3 fw-semibold border-0 bg-transparent"
                    style={{ color: isOpen ? '#0d6efd' : '#1e293b' }}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <div className="d-flex align-items-center gap-3 pe-3">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0 fw-bold small"
                        style={{
                          width: '32px',
                          height: '32px',
                          backgroundColor: isOpen ? '#0d6efd' : '#f1f5f9',
                          color: isOpen ? '#ffffff' : '#475569',
                          transition: 'all 0.25s ease'
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span>{faq.question}</span>
                    </div>
                    <span
                      className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                      style={{
                        width: '30px',
                        height: '30px',
                        backgroundColor: isOpen ? 'rgba(13, 110, 253, 0.1)' : '#f8fafc',
                        color: isOpen ? '#0d6efd' : '#64748b'
                      }}
                    >
                      <Icon
                        iconClass={isOpen ? "bi bi-chevron-up" : "bi bi-chevron-down"}
                        size="fs-6"
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      className="px-4 pb-4 pt-2 text-secondary"
                      style={{
                        borderTop: '1px solid #f1f5f9',
                        paddingLeft: '4.25rem',
                        lineHeight: '1.65'
                      }}
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      {/* CTA Section */}
      <section className="section-padding">
        <div className="container">
          <div className="row align-items-center g-4">
            <div className="col-lg-8">
              <div className="p-4 rounded-4" style={{ background: 'var(--bg-secondary)' }}>
                <h4 className="mb-2">Butuh Bantuan?</h4>
                <p className="text-muted mb-0">Tim support kami siap membantu setiap saat. Hubungi kami melalui WhatsApp atau Telepon.</p>
              </div>
            </div>
            <div className="col-lg-4 text-lg-end">
              <div className="d-flex gap-2 justify-content-lg-center">
                <a href="https://wa.me/6287727999117" className="btn btn-success rounded-pill">
                  <Icon iconClass="bi bi-whatsapp" />
                  <span className="ms-2">WhatsApp</span>
                </a>
                <a href="tel:+6287727999117" className="btn btn-primary rounded-pill">
                  <Icon iconClass="bi bi-telephone" />
                  <span className="ms-2">Telepon</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Units;