// Restoranın WhatsApp numarası (905xxxxxxxxx formatında)
const RESTORAN_WHATSAPP = "905551234567";
const DEPO_ANAHTARI = "qr_menu_masa_siparisleri_v1";

const menuVerisi = [
  { id: 101, kategori: "Mezeler", ad: "Haydari", aciklama: "Süzme yoğurt, taze nane, sarımsak ve sızma zeytinyağı", fiyat: 110, gorsel: "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=400&q=80" },
  { id: 102, kategori: "Mezeler", ad: "Acılı Ezme", aciklama: "İnce kıyılmış domates, kapya biber, isot, nar ekşisi ve zeytinyağı", fiyat: 105, gorsel: "https://images.unsplash.com/photo-1572449043416-55f4685c9bbf?auto=format&fit=crop&w=400&q=80" },
  { id: 103, kategori: "Mezeler", ad: "Muhammara", aciklama: "Közlenmiş kırmızı biber, ceviz içi, tahin ve baharat harmanı", fiyat: 125, gorsel: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?auto=format&fit=crop&w=400&q=80" },
  { id: 104, kategori: "Mezeler", ad: "Çiğ Köfte Dürümlük Porsiyon", aciklama: "Marul, limon, nar ekşisi ve taze nane eşliğinde", fiyat: 140, gorsel: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=400&q=80" },

  { id: 201, kategori: "Ana Yemekler", ad: "Adana Kebap", aciklama: "Zırh kıyması, közlenmiş domates ve biber, lavaş ile", fiyat: 340, gorsel: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80" },
  { id: 202, kategori: "Ana Yemekler", ad: "Karışık Izgara", aciklama: "Kuzu şiş, tavuk kanat, adana ve pirzola", fiyat: 520, gorsel: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80" },
  { id: 203, kategori: "Ana Yemekler", ad: "Kuzu Pirzola", aciklama: "Meşe kömüründe pişmiş 4 parça pirzola, iç pilav ve köz sebze", fiyat: 560, gorsel: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=400&q=80" },
  { id: 204, kategori: "Ana Yemekler", ad: "Tavuk Şiş Porsiyon", aciklama: "Özel sosla marine edilmiş yumuşak tavuk şiş, sumaklı soğan ile", fiyat: 290, gorsel: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=400&q=80" },
  { id: 205, kategori: "Ana Yemekler", ad: "Beyti Kebap", aciklama: "Lavaşta sarılı kebap dilimleri, tereyağlı sos ve süzme yoğurt", fiyat: 380, gorsel: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80" },

  { id: 301, kategori: "İçecekler", ad: "Açık Yayık Ayran", aciklama: "Soğuk servis, köpüklü yayık ayran", fiyat: 65, gorsel: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&q=80" },
  { id: 302, kategori: "İçecekler", ad: "Ev Yapımı Şalgam (Acılı / Acısız)", aciklama: "Soğuk şişe veya bardak servis", fiyat: 70, gorsel: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80" },
  { id: 303, kategori: "İçecekler", ad: "Kola / Gazlı İçecek", aciklama: "330 ml buz gibi servis", fiyat: 65, gorsel: "https://images.unsplash.com/photo-1554866585-cd94860890b7?auto=format&fit=crop&w=400&q=80" },
  { id: 304, kategori: "İçecekler", ad: "Demleme Çay", aciklama: "İnce belli bardakta sıcak servis", fiyat: 35, gorsel: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80" },
  { id: 305, kategori: "İçecekler", ad: "Türk Kahvesi", aciklama: "Lokum ve su ile bol köpüklü servis", fiyat: 90, gorsel: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80" },

  { id: 401, kategori: "Tatlılar", ad: "Fıstıklı Künefe", aciklama: "Sıcak servis, bol fıstık ve kaymak ile", fiyat: 210, gorsel: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80" },
  { id: 402, kategori: "Tatlılar", ad: "Fırın Sütlaç", aciklama: "Üzeri kızarmış, vanilyalı ve tarçınlı soğuk tatlı", fiyat: 135, gorsel: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80" },
  { id: 403, kategori: "Tatlılar", ad: "Katmer", aciklama: "İnce açılmış hamur, bol kaymak ve fıstık ile sıcak servis", fiyat: 240, gorsel: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=400&q=80" }
];

function paraFormatla(tutar) {
  return `${tutar.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺`;
}

function masaAnahtariTemizle(masa) {
  return masa.trim().toLowerCase();
}

function tumMasaKayitlariniAl() {
  try {
    return JSON.parse(localStorage.getItem(DEPO_ANAHTARI)) || {};
  } catch {
    return {};
  }
}

function tumMasaKayitlariniYaz(veri) {
  localStorage.setItem(DEPO_ANAHTARI, JSON.stringify(veri));
}

function masaGecmisiniAl(masaAdi) {
  const anahtar = masaAnahtariTemizle(masaAdi);
  if (!anahtar) return [];
  const tumu = tumMasaKayitlariniAl();
  return tumu[anahtar] || [];
}

function masaSiparisEkle(masaAdi, kalemler, not) {
  const anahtar = masaAnahtariTemizle(masaAdi);
  if (!anahtar) return;
  const tumu = tumMasaKayitlariniAl();
  if (!tumu[anahtar]) tumu[anahtar] = [];

  tumu[anahtar].push({
    zaman: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
    not: not || "",
    kalemler
  });
  tumMasaKayitlariniYaz(tumu);
}

function masaGecmisiniSil(masaAdi) {
  const anahtar = masaAnahtariTemizle(masaAdi);
  if (!anahtar) return;
  const tumu = tumMasaKayitlariniAl();
  delete tumu[anahtar];
  tumMasaKayitlariniYaz(tumu);
}

function gecmisToplaminiHesapla(gecmis) {
  return gecmis.reduce((genel, tur) => {
    const turToplam = tur.kalemler.reduce((s, k) => s + k.adet * k.fiyat, 0);
    return genel + turToplam;
  }, 0);
}

function yedekGorselSVG(baslik) {
  const harf = (baslik || "Y").slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
    <rect width="200" height="200" fill="#1f1f27"/>
    <circle cx="100" cy="88" r="44" fill="#dc2626" opacity="0.22"/>
    <text x="100" y="100" text-anchor="middle" fill="#f87171" font-family="system-ui,sans-serif" font-size="36" font-weight="800">${harf}</text>
    <text x="100" y="156" text-anchor="middle" fill="#a1a1aa" font-family="system-ui,sans-serif" font-size="14">MENÜ</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function gorselHata(imgEl, baslik) {
  imgEl.onerror = null;
  imgEl.src = yedekGorselSVG(baslik);
}

const kategoriler = ["Tümü", ...new Set(menuVerisi.map((item) => item.kategori))];
let seciliKategori = "Tümü";
let sepet = {};

const params = new URLSearchParams(window.location.search);
const masaNo = params.get("masa");
const masaInput = document.getElementById("masa-input");

if (masaNo) {
  document.getElementById("masa-bilgisi").textContent = `Masa ${masaNo} • QR Dijital Menü`;
  masaInput.value = masaNo;
}

const kategoriBar = document.getElementById("kategori-bar");
const menuListesi = document.getElementById("menu-listesi");
const navbarSepetBtn = document.getElementById("navbar-sepet-btn");
const sepetAdetRozet = document.getElementById("sepet-adet-rozet");
const navbarSepetTutar = document.getElementById("navbar-sepet-tutar");
const sepetModal = document.getElementById("sepet-modal");
const sepetDetayListesi = document.getElementById("sepet-detay-listesi");
const modalYeniToplamEl = document.getElementById("modal-yeni-toplam");
const modalGenelToplamEl = document.getElementById("modal-genel-toplam");
const modalUrunSayisiEl = document.getElementById("modal-urun-sayisi");
const oncekiSiparisKutusu = document.getElementById("onceki-siparis-kutusu");
const oncekiSiparisBaslik = document.getElementById("onceki-siparis-baslik");
const oncekiSiparisListesi = document.getElementById("onceki-siparis-listesi");

function kategorileriCiz() {
  kategoriBar.innerHTML = "";
  kategoriler.forEach((kat) => {
    const sayi =
      kat === "Tümü"
        ? menuVerisi.length
        : menuVerisi.filter((item) => item.kategori === kat).length;

    const btn = document.createElement("button");
    btn.className = `kategori-btn ${kat === seciliKategori ? "aktif" : ""}`;
    btn.innerHTML = `<span>${kat}</span><span class="kat-sayac">${sayi}</span>`;
    btn.addEventListener("click", () => {
      seciliKategori = kat;
      kategorileriCiz();
      menuyuCiz();
    });
    kategoriBar.appendChild(btn);
  });
}

function menuyuCiz() {
  const filtreli =
    seciliKategori === "Tümü"
      ? menuVerisi
      : menuVerisi.filter((item) => item.kategori === seciliKategori);

  menuListesi.innerHTML = filtreli
    .map((urun) => {
      const adet = sepet[urun.id] || 0;
      const gorselSrc = urun.gorsel || yedekGorselSVG(urun.ad);
      return `
        <article class="urun-kart ${adet > 0 ? "secili" : ""}">
          <div class="urun-gorsel-kutu">
            <img
              class="urun-gorsel"
              src="${gorselSrc}"
              alt="${urun.ad}"
              loading="lazy"
              onerror="gorselHata(this, '${urun.ad.replace(/'/g, "")}')"
            />
          </div>
          <div class="urun-icerik">
            <div class="urun-ust">
              <span class="urun-kategori-etiket">${urun.kategori}</span>
              <div class="urun-baslik">${urun.ad}</div>
              <p class="urun-aciklama">${urun.aciklama}</p>
            </div>
            <div class="urun-alt">
              <div class="urun-fiyat">${urun.fiyat} <small>₺</small></div>
              <div class="adet-kontrol">
                ${
                  adet > 0
                    ? `<button class="adet-btn" onclick="adetDegistir(${urun.id}, -1)" aria-label="Azalt">−</button>
                       <span class="adet-sayi">${adet}</span>`
                    : ""
                }
                <button class="adet-btn ekle" onclick="adetDegistir(${urun.id}, 1)" aria-label="Ekle">+</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function adetDegistir(id, fark) {
  const yeniAdet = (sepet[id] || 0) + fark;
  if (yeniAdet <= 0) {
    delete sepet[id];
  } else {
    sepet[id] = yeniAdet;
  }
  menuyuCiz();
  sepetiGuncelle();

  navbarSepetBtn.classList.remove("sepet-pop");
  void navbarSepetBtn.offsetWidth;
  navbarSepetBtn.classList.add("sepet-pop");
}

function oncekiSiparisleriCiz() {
  const aktifMasa = masaInput.value.trim();
  const gecmis = masaGecmisiniAl(aktifMasa);
  const yeniTutar = Object.entries(sepet).reduce((toplam, [id, adet]) => {
    const urun = menuVerisi.find((u) => u.id === Number(id));
    return toplam + (urun ? urun.fiyat * adet : 0);
  }, 0);

  if (gecmis.length > 0) {
    oncekiSiparisKutusu.classList.remove("gizli");
    oncekiSiparisBaslik.textContent = `Masa ${aktifMasa} - Önceki Siparişler (${gecmis.length} tur)`;
    oncekiSiparisListesi.innerHTML = gecmis
      .map((tur, idx) => {
        const ozet = tur.kalemler.map((k) => `${k.adet}x ${k.ad}`).join(", ");
        const turTutar = tur.kalemler.reduce((s, k) => s + k.adet * k.fiyat, 0);
        return `<div>• <strong>${idx + 1}. Sipariş (${tur.zaman}):</strong> ${ozet} — <em>${turTutar} ₺</em></div>`;
      })
      .join("");
  } else {
    oncekiSiparisKutusu.classList.add("gizli");
    oncekiSiparisListesi.innerHTML = "";
  }

  const gecmisToplam = gecmisToplaminiHesapla(gecmis);
  modalGenelToplamEl.textContent = paraFormatla(gecmisToplam + yeniTutar);
}

function sepetiGuncelle() {
  let toplamAdet = 0;
  let toplamTutar = 0;

  Object.entries(sepet).forEach(([id, adet]) => {
    const urun = menuVerisi.find((u) => u.id === Number(id));
    if (urun) {
      toplamAdet += adet;
      toplamTutar += urun.fiyat * adet;
    }
  });

  if (toplamAdet > 0) {
    sepetAdetRozet.classList.remove("gizli");
    sepetAdetRozet.textContent = toplamAdet;
  } else {
    sepetAdetRozet.classList.add("gizli");
  }

  navbarSepetTutar.textContent = paraFormatla(toplamTutar);
  modalYeniToplamEl.textContent = paraFormatla(toplamTutar);
  modalUrunSayisiEl.textContent =
    toplamAdet > 0 ? `${toplamAdet} yeni ürün seçildi` : "Yeni ürün seçilmedi";

  sepetDetayListesi.innerHTML =
    toplamAdet > 0
      ? Object.entries(sepet)
          .map(([id, adet]) => {
            const urun = menuVerisi.find((u) => u.id === Number(id));
            return `
              <div class="sepet-satir">
                <div>
                  <strong>${urun.ad}</strong>
                  <div style="font-size:0.8rem; color:#a1a1aa;">${urun.fiyat * adet} ₺</div>
                </div>
                <div class="sepet-satir-kontrol">
                  <button class="adet-btn" onclick="adetDegistir(${urun.id}, -1)">−</button>
                  <span class="adet-sayi">${adet}</span>
                  <button class="adet-btn ekle" onclick="adetDegistir(${urun.id}, 1)">+</button>
                </div>
              </div>
            `;
          })
          .join("")
      : `<div style="font-size:0.88rem; color:#a1a1aa; padding:6px 0;">Ek sipariş vermek için menüden ürün ekleyebilir veya mevcut masa adisyonunu inceleyebilirsin.</div>`;

  oncekiSiparisleriCiz();
}

masaInput.addEventListener("input", oncekiSiparisleriCiz);

document.getElementById("masa-sifirla-btn").addEventListener("click", () => {
  const aktifMasa = masaInput.value.trim();
  if (!aktifMasa) return;
  masaGecmisiniSil(aktifMasa);
  oncekiSiparisleriCiz();
});

navbarSepetBtn.addEventListener("click", () => {
  oncekiSiparisleriCiz();
  sepetModal.classList.remove("gizli");
});

document.getElementById("modal-kapat-btn").addEventListener("click", () => {
  sepetModal.classList.add("gizli");
});

sepetModal.addEventListener("click", (e) => {
  if (e.target === sepetModal) {
    sepetModal.classList.add("gizli");
  }
});

document.getElementById("whatsapp-gonder-btn").addEventListener("click", () => {
  const girilenMasa = masaInput.value.trim();
  if (!girilenMasa) {
    alert("Lütfen masa numaranızı yazın.");
    masaInput.focus();
    return;
  }

  const yeniKalemler = Object.entries(sepet)
    .map(([id, adet]) => {
      const urun = menuVerisi.find((u) => u.id === Number(id));
      return urun ? { id: urun.id, ad: urun.ad, fiyat: urun.fiyat, adet } : null;
    })
    .filter(Boolean);

  if (yeniKalemler.length === 0) {
    alert("Lütfen sepete en az 1 ürün ekleyin.");
    return;
  }

  const not = document.getElementById("siparis-notu").value.trim();
  const oncekiTurlar = masaGecmisiniAl(girilenMasa);
  const oncekiToplam = gecmisToplaminiHesapla(oncekiTurlar);
  const yeniToplam = yeniKalemler.reduce((s, k) => s + k.adet * k.fiyat, 0);
  const genelToplam = oncekiToplam + yeniToplam;

  const yeniSatirlar = yeniKalemler.map(
    (k) => `• ${k.adet}x ${k.ad} (${k.adet * k.fiyat} ₺)`
  );

  let mesaj = `*MASA ${girilenMasa} - SİPARİŞ (${oncekiTurlar.length + 1}. EKLEME)*\n\n`;

  if (oncekiTurlar.length > 0) {
    const oncekiSatirlar = oncekiTurlar.flatMap((tur, i) =>
      tur.kalemler.map((k) => `• [${i + 1}. tur] ${k.adet}x ${k.ad} (${k.adet * k.fiyat} ₺)`)
    );
    mesaj += `*Önceki Siparişler:*\n${oncekiSatirlar.join("\n")}\n\n`;
  }

  mesaj += `*Yeni Eklenenler:*\n${yeniSatirlar.join("\n")}\n\n`;
  if (not) {
    mesaj += `*Not:* ${not}\n`;
  }
  mesaj += `*Bu Sipariş:* ${yeniToplam} ₺\n`;
  mesaj += `*Masa Genel Toplamı:* ${genelToplam} ₺`;

  // Bu siparişi masanın geçmişine kaydet ve aktif sepeti temizle
  masaSiparisEkle(girilenMasa, yeniKalemler, not);
  sepet = {};
  document.getElementById("siparis-notu").value = "";
  menuyuCiz();
  sepetiGuncelle();

  const url = `https://wa.me/${RESTORAN_WHATSAPP}?text=${encodeURIComponent(mesaj)}`;
  window.open(url, "_blank");
});

kategorileriCiz();
menuyuCiz();
sepetiGuncelle();
