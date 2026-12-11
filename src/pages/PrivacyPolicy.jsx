import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../assets/css/PrivacyPolicy.css";

function PrivacyPolicy() {
  const [activeSection, setActiveSection] = useState("mitracom-support");

  const sections = [
    { id: "mitracom-support", title: "1. Mitracom Support", icon: "bi bi-app-indicator" },
    { id: "informasi-dikumpulkan", title: "2. Informasi yang Kami Kumpulkan", icon: "bi bi-file-earmark-text" },
    { id: "data-lokasi", title: "3. Data Lokasi", icon: "bi bi-geo-alt" },
    { id: "penggunaan-informasi", title: "4. Cara Kami Menggunakan Informasi", icon: "bi bi-gear" },
    { id: "berbagi-informasi", title: "5. Berbagi Informasi", icon: "bi bi-share" },
    { id: "keamanan-data", title: "6. Penyimpanan dan Keamanan Data", icon: "bi bi-shield-check" },
    { id: "izin-aplikasi", title: "7. Izin Aplikasi Android", icon: "bi bi-phone" },
    { id: "penggunaan-internal", title: "8. Penggunaan Internal", icon: "bi bi-person-badge" },
    { id: "hak-pengguna", title: "9. Hak Pengguna", icon: "bi bi-person-check" },
    { id: "perubahan-kebijakan", title: "10. Perubahan Kebijakan Privasi", icon: "bi bi-clock-history" },
    { id: "hubungi-kami", title: "11. Kontak Kami", icon: "bi bi-envelope" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="privacy-page">
      <div className="privacy-ambient"></div>

      {/* Header */}
      <div className="privacy-header">
        <div className="container">
          <div className="privacy-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="current">Privacy Policy</span>
          </div>
          <div>
            <span className="privacy-tag-badge">
              <i className="bi bi-shield-lock-fill"></i> KEBIJAKAN PRIVASI
            </span>
          </div>
          <h1 className="privacy-title">Kebijakan Privasi</h1>
          <p className="privacy-subtitle">
            Transparansi mengenai komitmen perlindungan data dan pemrosesan informasi pada layanan PT. Mitracom Solusi Teknologi
          </p>
        </div>
      </div>

      <div className="container privacy-content-wrap">
        <div className="row g-4">
          {/* Sticky Table of Contents (Desktop Sidebar) */}
          <div className="col-lg-4 d-none d-lg-block privacy-toc-column">
            <div className="privacy-toc-card">
              <div className="privacy-toc-title">
                <i className="bi bi-list-nested"></i> Daftar Isi Kebijakan
              </div>
              <ul className="privacy-toc-list">
                {sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className={`privacy-toc-link ${activeSection === sec.id ? "active" : ""}`}
                    >
                      {sec.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Main Privacy Policy Document */}
          <div className="col-lg-8">
            <div className="privacy-document-card">
              {/* Introduction Callout */}
              <div className="privacy-intro-box">
                <p>
                  <strong>PT. Mitracom Solusi Teknologi</strong> (“Mitracom” atau “Kami”) menghargai privasi setiap pengguna dan pelanggan. Kebijakan Privasi ini menjelaskan bagaimana Kami mengumpulkan, menggunakan, menyimpan, dan melindungi informasi pribadi ketika Anda mengakses website Mitracom, menggunakan layanan internet, maupun menggunakan aplikasi Mitracom Support.
                  Dengan mengakses website atau menggunakan layanan Mitracom, Anda dianggap telah membaca dan memahami Kebijakan Privasi ini.
                </p>
              </div>

              {/* Section 2: Informasi yang Kami Kumpulkan */}
              <div id="informasi-dikumpulkan" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-file-earmark-text"></i>
                  </div>
                  <h3 className="privacy-section-title">1. Informasi yang Kami Kumpulkan</h3>
                </div>
                <p className="privacy-paragraph">
                  Kami dapat mengumpulkan informasi yang diperlukan untuk menyediakan layanan dan menjalankan kegiatan operasional, meliputi:
                </p>
                <p className="privacy-paragraph">
                  <strong>a. Informasi Identitas dan Kontak</strong>
                </p>
                <ul className="privacy-list">
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Informasi yang diberikan saat proses pendaftaran atau komunikasi dengan Mitracom, seperti nama, nomor telepon, alamat, dan informasi identitas lainnya yang diperlukan.</span>
                  </li>
                  <p className="privacy-paragraph">
                  <strong>b. Informasi Layanan Pelanggan</strong>
                </p>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Informasi yang berkaitan dengan penggunaan layanan internet, seperti nomor pelanggan, paket berlangganan, alamat pemasangan, status layanan, dan riwayat permintaan bantuan</span>
                  </li>
                  <p className="privacy-paragraph">
                  <strong>c. Informasi Transaksi dan Pembayaran</strong>
                </p>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Informasi terkait tagihan, riwayat pembayaran, status transaksi, serta informasi lain yang diperlukan untuk administrasi pembayaran layanan.</span>
                  </li>
                  <p className="privacy-paragraph">
                  <strong>d. Informasi Teknis dan Perangkat</strong>
                </p>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Informasi teknis yang diperlukan untuk menjaga keamanan dan kelancaran layanan, seperti alamat IP, jenis perangkat, sistem operasi, browser, serta catatan aktivitas sistem.</span>
                  </li>
                  <p className="privacy-paragraph">
                  <strong>e. Informasi Lokasi</strong>
                </p>
                <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Informasi lokasi yang diperlukan oleh fitur tertentu pada aplikasi Mitracom Support untuk mendukung kegiatan operasional internal perusahaan.</span>
                  </li>
                </ul>
                <p className="privacy-paragraph">
                  Kami berupaya mengumpulkan informasi hanya sesuai kebutuhan pelayanan dan operasional Mitracom.
                </p>
              </div>

              {/* Section 2: Informasi yang Kami Kumpulkan */}
              <div id="informasi-dikumpulkan" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-file-earmark-text"></i>
                  </div>
                  <h3 className="privacy-section-title">2. Tujuan Penggunaan Informasi</h3>
                </div>
                <p className="privacy-paragraph">
                  Informasi yang Kami kumpulkan dapat digunakan untuk:
                </p>
                <ul className="privacy-list">
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Memproses pendaftaran dan permintaan berlangganan layanan internet.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Melakukan pengecekan ketersediaan jaringan dan proses pemasangan.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Mengelola akun dan informasi pelanggan.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Mengelola tagihan, pembayaran, dan pencatatan transaksi.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Menyampaikan informasi terkait layanan, tagihan, dan pemberitahuan penting.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Memberikan bantuan pelanggan serta menangani keluhan dan gangguan teknis.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Menjaga keamanan, kestabilan, dan kinerja sistem.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Melakukan pemeliharaan serta pengembangan layanan.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Memenuhi kewajiban sesuai peraturan perundang-undangan.</span>
                  </li>
                </ul>
              </div>

              {/* Section 1: Mitracom Support */}
              <div id="mitracom-support" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-app-indicator"></i>
                  </div>
                  <h3 className="privacy-section-title">3. Penggunaan Informasi pada Aplikasi Mitracom Support</h3>
                </div>
                <p className="privacy-paragraph">
                  Mitracom Support (MSupport) merupakan aplikasi internal yang digunakan oleh karyawan dan personel berwenang di PT Mitracom Solusi Teknologi untuk mendukung kegiatan operasional perusahaan.
                </p>
                <p className="privacy-paragraph">
                  Aplikasi ini dapat menggunakan informasi akun untuk proses login dan verifikasi pengguna, informasi perangkat, data lokasi apabila diperlukan oleh fitur tertentu, serta informasi lain yang mendukung kegiatan operasional internal.
                </p>
                <div className="privacy-callout">
                  <i className="bi bi-info-circle-fill privacy-callout-icon"></i>
                  <p className="privacy-callout-text">
                    Akses terhadap fitur dan informasi aplikasi dibatasi sesuai kebutuhan pekerjaan dan kewenangan masing-masing pengguna.
                  </p>
                </div>
              </div>

              {/* Section 3: Data Lokasi */}
              <div id="data-lokasi" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <h3 className="privacy-section-title">4. Penggunaan Data Lokasi</h3>
                </div>
                <p className="privacy-paragraph">
                  Aplikasi Mitracom Support dapat mengakses data lokasi perangkat apabila diperlukan oleh fitur tertentu untuk mendukung kegiatan operasional internal perusahaan.
                </p>
                <p className="privacy-paragraph">
                  Akses lokasi dilakukan berdasarkan izin yang diberikan oleh pengguna melalui perangkat Android. Pengguna dapat melihat dan mengatur izin akses lokasi melalui pengaturan perangkat masing-masing.
                </p>
                <div className="privacy-callout">
                  <i className="bi bi-shield-exclamation privacy-callout-icon"></i>
                  <p className="privacy-callout-text">
                    Data lokasi digunakan hanya untuk mendukung fungsi aplikasi dan kebutuhan operasional internal Mitracom. 
                    Apabila izin lokasi dinonaktifkan, fitur aplikasi yang memerlukan akses lokasi mungkin tidak dapat berfungsi secara optimal.
                  </p>
                </div>
              </div>

              {/* Section 4: Cara Kami Menggunakan Informasi */}
              <div id="penggunaan-informasi" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-gear"></i>
                  </div>
                  <h3 className="privacy-section-title">5. Pembagian Informasi kepada Pihak Lain</h3>
                </div>
                <p className="privacy-paragraph">
                  Mitracom tidak menjual informasi pribadi pelanggan kepada pihak lain.
                  Informasi dapat diberikan secara terbatas kepada pihak lain apabila diperlukan untuk:
                </p>
                <ul className="privacy-list">
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Menyediakan dan menjalankan fungsi aplikasi;</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Mendukung penyediaan dan pemeliharaan layanan.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Memproses transaksi melalui penyedia layanan pembayaran.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Mendukung kebutuhan sistem, komunikasi, dan infrastruktur teknologi.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Memenuhi kewajiban hukum atau permintaan resmi dari pihak berwenang.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Menangani kebutuhan operasional yang berkaitan langsung dengan layanan pelanggan.</span>
                  </li>
                  <p className="privacy-paragraph">
                  Pemberian informasi kepada pihak lain dilakukan sesuai kebutuhan layanan dan ketentuan yang berlaku.
                </p>
                </ul>
              </div>

              {/* Section 5: Berbagi Informasi */}
              <div id="berbagi-informasi" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-share"></i>
                  </div>
                  <h3 className="privacy-section-title">6. Penyimpanan dan Keamanan Informasi</h3>
                </div>
                <p className="privacy-paragraph">
                  Mitracom menerapkan langkah-langkah pengamanan teknis dan administratif untuk melindungi informasi dari akses, penggunaan, perubahan, atau penyebaran tanpa izin.
                </p>
                <p className="privacy-paragraph">
                  Informasi disimpan selama masih diperlukan untuk keperluan pelayanan, kegiatan operasional, penyelesaian transaksi, dan pemenuhan kewajiban hukum.
                </p>
                <p className="privacy-paragraph">
                  Apabila informasi sudah tidak diperlukan, penghapusan atau pengelolaannya dilakukan sesuai ketentuan penyimpanan data yang berlaku.
                </p>
              </div>

              {/* Section 4: Cara Kami Menggunakan Informasi */}
              <div id="penggunaan-informasi" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-gear"></i>
                  </div>
                  <h3 className="privacy-section-title">7. Hak Pengguna dan Pelanggan</h3>
                </div>
                <p className="privacy-paragraph">
                  Pengguna dan pelanggan dapat mengajukan permintaan terkait informasi pribadi yang dikelola oleh Mitracom, termasuk:
                </p>
                <ul className="privacy-list">
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Meminta informasi mengenai penggunaan data pribadi.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Meminta akses untuk melihat data pribadi yang dimiliki Mitracom.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Meminta perbaikan atau pembaruan informasi yang tidak sesuai.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Menghentikan persetujuan penggunaan data apabila penggunaan tersebut didasarkan pada persetujuan.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Meminta penghapusan data pribadi sesuai ketentuan yang berlaku.</span>
                  </li>
                  <li className="privacy-list-item">
                    <i className="bi bi-arrow-right-circle-fill"></i>
                    <span>Menyampaikan keberatan atau keluhan terkait penggunaan informasi pribadi.</span>
                  </li>
                  <p className="privacy-paragraph">
                  Permintaan dapat disampaikan melalui kontak resmi Mitracom. Kami dapat melakukan pemeriksaan identitas sebelum memproses permintaan tersebut.
                </p>
                </ul>
              </div>

              {/* Section 7: Izin Aplikasi */}
              <div id="izin-aplikasi" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-phone"></i>
                  </div>
                  <h3 className="privacy-section-title">8. Tautan ke Situs Pihak Ketiga</h3>
                </div>
                <p className="privacy-paragraph">
                  Website Mitracom dapat memuat tautan menuju website atau layanan pihak ketiga. Kebijakan Privasi ini tidak berlaku untuk website pihak ketiga tersebut.
                </p>
                <p className="privacy-paragraph">
                  Kami menyarankan pengguna untuk membaca kebijakan privasi masing-masing pihak sebelum menggunakan layanan mereka.
                </p>
              </div>

              {/* Section 8: Penggunaan Internal
              <div id="penggunaan-internal" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-person-badge"></i>
                  </div>
                  <h3 className="privacy-section-title">Penggunaan Internal</h3>
                </div>
                <p className="privacy-paragraph">
                  Mitracom Support ditujukan untuk penggunaan internal oleh karyawan dan personel yang berwenang di PT. Mitracom Solusi Teknologi.
                </p>
                <p className="privacy-paragraph">
                  Informasi yang diproses melalui aplikasi digunakan untuk mendukung kegiatan dan kebutuhan pekerjaan serta operasional perusahaan.
                </p>
              </div> */}

              {/* Section 9: Hak Pengguna
              <div id="hak-pengguna" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-person-check"></i>
                  </div>
                  <h3 className="privacy-section-title">Hak Pengguna</h3>
                </div>
                <p className="privacy-paragraph">
                  Pengguna dapat meminta informasi mengenai pemrosesan data pribadi melalui Mitracom Support atau menyampaikan pertanyaan terkait privasi kepada Kami melalui kontak yang tersedia.
                </p>
                <p className="privacy-paragraph">
                  Pengguna juga dapat mengatur izin akses aplikasi, termasuk izin lokasi, melalui pengaturan perangkat Android.
                </p>
              </div> */}

              {/* Section 10: Perubahan Kebijakan Privasi */}
              <div id="perubahan-kebijakan" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-clock-history"></i>
                  </div>
                  <h3 className="privacy-section-title">9. Perubahan Kebijakan Privasi</h3>
                </div>
                <p className="privacy-paragraph">
                  Mitracom dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu untuk menyesuaikan dengan perubahan layanan, sistem, kegiatan operasional, maupun peraturan yang berlaku.
                </p>
                <p className="privacy-paragraph">
                  Setiap perubahan akan ditampilkan pada halaman ini dengan mencantumkan tanggal pembaruan terbaru.
                </p>
              </div>

              {/* Section 11: Hubungi Kami */}
              <div id="hubungi-kami" className="privacy-section-block">
                <div className="privacy-section-header">
                  <div className="section-icon-badge">
                    <i className="bi bi-envelope"></i>
                  </div>
                  <h3 className="privacy-section-title">10. Hubungi Kami</h3>
                </div>
                <p className="privacy-paragraph">
                  Apabila Anda memiliki pertanyaan, permintaan, atau keluhan terkait Kebijakan Privasi maupun penggunaan informasi pribadi, silakan menghubungi Mitracom melalui kontak resmi yang tersedia di website.
                </p>

                <div className="privacy-contact-box">
                  <h5>PT. MITRACOM SOLUSI TEKNOLOGI</h5>
                  <div className="privacy-contact-item">
                    <i className="bi bi-globe"></i>
                    <span>
                      Website:{" "}
                      <a href="https://mitracom.id/" target="_blank" rel="noopener noreferrer">
                        https://mitracom.id/
                      </a>
                    </span>
                  </div>
                  <div className="privacy-contact-item">
                    <i className="bi bi-envelope-fill"></i>
                    <span>
                      Email:{" "}
                      <a href="mailto:info@mitracom.id">
                        info@mitracom.id
                      </a>
                    </span>
                  </div>
                  <p className="mt-3 mb-0" style={{ fontSize: "0.88rem", color: "var(--text-secondary)" }}>
                    Kebijakan Privasi ini berlaku untuk penggunaan website Mitracom, layanan internet Mitracom, dan aplikasi Mitracom Support.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
