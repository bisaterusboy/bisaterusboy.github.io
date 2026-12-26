import React from "react";
import "../assets/css/LAYANAN.css";
import flyer1 from "../assets/img/pricelist/FLYERINTERNETVER2-SLIDE1REVISITERBARUUU.png";
import flyer2 from "../assets/img/pricelist/FLYERINTERNETVER2-SLIDE1REVISITERBARUUU2.png";
import flyer3 from "../assets/img/pricelist/FLYERINTERNETVER2-SLIDE1REVISITERBARUUU3-1.png";
import flyer4 from "../assets/img/pricelist/FLYERINTERNETVER2-SLIDE1REVISITERBARUUU4.png";

const flyers = [
  {
    id: 1,
    image: flyer1,
    alt: "Paket Internet Mitracom 1",
    whatsapp:
      "https://wa.me/6282260601982?text=Hallo, saya ingin memesan Home 1",
    layoutClass: "u-container-layout-1",
    imageClass: "u-image-1",
    btnClass: "u-btn-1",
    width: 3240,
    height: 4050,
  },
  {
    id: 2,
    image: flyer2,
    alt: "Paket Internet Mitracom 2",
    whatsapp:
      "https://wa.me/6282260601982?text=Hallo, saya ingin memesan Home 2",
    layoutClass: "u-container-layout-2",
    imageClass: "u-image-2",
    btnClass: "u-btn-2",
    width: 1536,
    height: 1920,
  },
  {
    id: 3,
    image: flyer3,
    alt: "Paket Internet Mitracom 3",
    whatsapp:
      "https://wa.me/6282260601982?text=Hallo, saya ingin memesan Home 3",
    layoutClass: "u-container-layout-3",
    imageClass: "u-image-3",
    btnClass: "u-btn-3",
    width: 1536,
    height: 1920,
  },
  {
    id: 4,
    image: flyer4,
    alt: "Paket Internet Mitracom 4",
    whatsapp:
      "https://wa.me/6282260601982?text=Hallo, saya ingin memesan Home 4",
    layoutClass: "u-container-layout-4",
    imageClass: "u-image-4",
    btnClass: "u-btn-4",
    width: 1536,
    height: 1920,
  },
];

function Pricelist() {
  return (
    <section className="u-clearfix u-shading u-section-1" id="block-1">
      <div className="u-clearfix u-sheet u-valign-middle-md u-sheet-1">
        <div className="custom-expanded u-list u-list-1">
          <div className="u-repeater u-repeater-1">
            {flyers.map((item) => (
              <div
                key={item.id}
                className="u-container-style u-list-item u-repeater-item"
              >
                <div
                  className={`u-container-layout u-similar-container u-valign-bottom-sm u-valign-bottom-xs ${item.layoutClass}`}
                >
                  <img
                    className={`u-image u-image-default ${item.imageClass}`}
                    src={item.image}
                    alt={item.alt}
                    data-image-width={item.width}
                    data-image-height={item.height}
                  />
                  <a
                    href={item.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`u-btn u-btn-round u-button-style u-hover-palette-1-light-1 u-palette-1-base u-radius ${item.btnClass}`}
                  >
                    Pesan Sekarang
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricelist;
