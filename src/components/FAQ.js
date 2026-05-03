'use client'
import { useState } from 'react'

const faqData = [
  {
    category: 'Ürün Hakkında',
    color: '#83bd81',
    questions: [
      {
        q: 'Cam balkon plise perde ne kadar sürer?',
        a: 'Fenetre Systems cam balkon plise perdeleri, ortalama 8–12 yıl sorunsuz kullanım sağlar. Bu süre kumaş tipine, güneş maruziyetine ve bakım düzenine göre değişir. Tam karartma kumaşlar UV\'ye daha duyarlı olduğundan bu seride ömür görece kısalabilir; açık gözenekli seriler ise en uzun ömürlü olanlardır.',
      },
      {
        q: 'Cam balkon plise perdeyi kirletmeden kaç yılda bir değiştirmem gerekir?',
        a: 'Düzenli bakım yapıldığında kumaşı beş ila yedi yılda bir yenilemeniz yeterlidir. Profil sistemi ise genellikle değiştirme gerektirmez; yalnızca kumaş yenileme siparişi verilir. Fenetre Systems, eski profil üzerine yeni kumaş montaj hizmeti sunar.',
      },
      {
        q: 'Plise perde ile jaluzi perde arasında ne fark var?',
        a: 'Plise perdede kumaş yatay katlama hareketiyle açılır/kapanır; kapalı pozisyonunda katlar üst rayda birikerek çok az yer kaplar. Jaluzide ise ince alüminyum ya da ahşap lameller dönerek ışık açısını ayarlar. Plise perde cam yüzeyine temas etmez; jaluzi camı kapatmaz ama ışık geçişini kırar. Her ikisinin de cam balkona uygulanabilen sistemleri mevcuttur.',
      },
      {
        q: 'Plise perdeyi kendi kendime açıp kapayabilir miyim?',
        a: 'Evet. Sistem yay gerilimi ve hafif baskıyla çalışır; herhangi bir elektrik ya da motor bağlantısı gerekmez. Bir elle bile kolayca kontrol edilebilir. Motorlu seçenek özellikle talep edilirse eklenebilir.',
      },
      {
        q: '"Honeycomb" ile "Plise" aynı şey mi?',
        a: 'Hayır. İkisi de katlama prensibiyle çalışsa da honeycomb (hücresel) perdede kumaş petek biçiminde ikili katmana sahiptir; bu yapı ısı yalıtımını önemli ölçüde artırır. Plise perde tek katmanlıdır. Enerji tasarrufu öncelikliyse honeycomb tercih edilmeli, estetik çeşitlilik öncelikliyse plise daha geniş seçenekler sunar.',
      },
    ],
  },
  {
    category: 'Ölçüm & Montaj',
    color: '#5a7a9e',
    questions: [
      {
        q: 'Ölçümü nasıl almalıyım?',
        a: 'Türkiye\'deki müşteriler için uzmanımız yerinde ölçüm yapar; ek ücret alınmaz. Avrupa\'daki müşteriler için fotoğraf ve bant metre ölçümüyle sipariş verilebilir. WhatsApp\'tan "cam genişliği" ve "cam yüksekliği" paylaşmanız yeterlidir; teknik ekip kontrol eder. Isıcamlı ve çift cam arası sistemlerde mutlaka profesyonel ölçüm gerekir.',
      },
      {
        q: 'Montaj ne kadar sürer?',
        a: 'Tek bir pencere için montaj 45–90 dakika, birden fazla panel için oda başına 1–2 saat hesaplanmalıdır. Ekip aletlerini ve malzemeleri yanında getirir; siz hiçbir şey sağlamak zorunda değilsiniz.',
      },
      {
        q: 'Cam balkon profilim standart dışı, uygulanabilir mi?',
        a: 'Büyük çoğunluğunda evet. Fenetre Systems keşif ekibi standart dışı sistemler için özel aparat ve profil uyarlaması yapabiliyor. Bu uyarlama ihtiyacı yerinde keşifte belirlenir; maliyetine önceden bilgi verilir.',
      },
      {
        q: 'Delik açılacak mı, cam zarar görür mü?',
        a: 'Vidalı sistemde alüminyum ya da PVC çerçeveye küçük delikler açılır; cam panele dokunulmaz. Yapıştırmalı sistemde hiçbir yüzeye delik açılmaz; yalnızca cam veya çerçeveye özel bant uygulanır. Her iki sistemde de cam hiçbir şekilde hasar görmez.',
      },
    ],
  },
  {
    category: 'Fiyat & Sipariş',
    color: '#c9a84c',
    questions: [
      {
        q: 'Fiyatlandırma nasıl yapılıyor?',
        a: 'Fiyat metrekare üzerinden hesaplanır. Genişlik ve yüksekliği çarparak metrekareyi bulun. Seçilen kumaş serisi ve profil rengi fiyatı etkiler. 1 m² altındaki siparişler 1 m² olarak fiyatlandırılır. Türkiye\'de montaj dahildir; Avrupa teslimatlarında kargo ayrı fiyatlandırılır. WhatsApp\'tan doğrudan teklif alabilirsiniz.',
      },
      {
        q: 'Toplu sipariş indirimi var mı?',
        a: 'Evet. 10 m² ve üzeri siparişlerde toplu indirim uygulanır. Otel, rezidans veya ofis projelerinde proje bazlı özel fiyatlandırma yapılır. Bayilik başvurusu için ayrıca avantajlı fiyat listesi sunulur.',
      },
      {
        q: 'Ödeme nasıl yapılıyor?',
        a: 'Sipariş onayı sırasında %50 depozito alınır, teslimat ve montaj tamamlandığında kalan ödeme yapılır. Avrupa siparişlerinde banka havalesi ya da kredi kartıyla ödeme yapılabilir. Fatura (kurumsal fatura dahil) sipariş belgesinde belirtilir.',
      },
    ],
  },
  {
    category: 'Avrupa Teslimat',
    color: '#3b7dd8',
    questions: [
      {
        q: 'Almanya\'ya teslimat kaç gün sürer?',
        a: 'Almanya\'ya ortalama 4–6 iş günü içinde kapıya teslim yapılır. DHL Express tercih edildiğinde bu süre 3–4 güne inebilir. Sipariş üretim süresi (7–10 gün) ayrıca hesaplanmalıdır; yani ürün elinize toplam 11–16 gün içinde ulaşır.',
      },
      {
        q: 'Avrupa\'da montaj hizmeti var mı?',
        a: 'Avrupa teslimatlarında montaj dahil değildir; ürün demonte olarak gönderilir. Ürünle birlikte Türkçe, İngilizce ve Almanca montaj kılavuzu gönderilir. WhatsApp üzerinden canlı video görüşme ile montaj esnasında teknik destek sunulabilir. Kurulum genellikle 30–60 dakika sürer.',
      },
      {
        q: 'Avrupa\'ya gönderilen ürünler garantili mi?',
        a: 'Evet. Tüm ürünler garanti belgesiyle birlikte gönderilir. Garanti kapsamındaki bir arıza olduğunda ürünü Türkiye\'ye geri göndermek gerekmez; fotoğraf ve video ile durum değerlendirilir, gerekirse yedek parça kargo ile gönderilir.',
      },
      {
        q: 'Avrupa gümrüğünde ek ücret çıkar mı?',
        a: 'AB üyesi ülkelere gönderilen ürünlerde Fenetre Systems gümrük belgelerini hazırlar ve doğru tarife kodu kullanır. Müşterinin ek gümrük ücreti ödemesi beklenmez. AB dışı ülkelere yapılan teslimaatlarda yerel gümrük kuralları geçerli olabilir; bu durum siparişten önce müşteriye bildirilir.',
      },
    ],
  },
  {
    category: 'Bakım & Garanti',
    color: '#5aad8a',
    questions: [
      {
        q: '2 yıl garanti kapsamı neyi içeriyor?',
        a: 'Garanti; kumaşta fabrika kaynaklı solma ve desen bozulması, alüminyum profilde şekil bozukluğu ve renk dökülmesi, mekanizmada arıza ve sıkışma durumlarını kapsar. Kullanıcı kaynaklı hasar (kesmek, yırtmak, üzerine oturmak) kapsam dışındadır. Garanti talebi için WhatsApp üzerinden fotoğraf gönderilmesi yeterlidir.',
      },
      {
        q: 'Kumaş yıkanabilir mi?',
        a: 'Kumaş çerçeveden çıkarılarak yıkanamaz; bu nedenle kumaşı yerinde temizlemeniz gerekir. Tül ve güneşlik kumaşlar ıslak mikrofiber bezle silinebilir. Karartma kumaşlar yalnızca kuru bez ile temizlenmelidir. Çamaşır suyu, aseton veya alkol bazlı temizleyici kesinlikle kullanılmamalıdır.',
      },
    ],
  },
]

export default function FAQ() {
  const [openItems, setOpenItems] = useState({})

  const toggle = (catIdx, qIdx) => {
    const key = `${catIdx}-${qIdx}`
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const allQs = faqData.flatMap(cat => cat.questions.map(q => ({ q: q.q, a: q.a })))
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allQs.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }

  return (
    <section id="sss" className="section-py bg-white" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-14">
          <div className="section-label mx-auto w-fit">
            <svg className="w-3.5 h-3.5 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Sıkça Sorulan Sorular
          </div>
          <h2 id="faq-heading" className="text-3xl md:text-4xl font-extrabold text-brand-text mb-4">
            Aklınızdaki Soruların <span className="text-brand-green">Tamamı Burada</span>
          </h2>
          <p className="text-brand-text2 max-w-xl mx-auto">
            Ürün seçiminden montaja, garantiden Avrupa teslimatına — sık sorulan her soruya dürüst, somut yanıtlar.
          </p>
        </div>

        <div className="space-y-6">
          {faqData.map((cat, catIdx) => (
            <div key={catIdx} className="bg-brand-bg rounded-2xl border border-brand-border overflow-hidden">
              {/* Category header */}
              <div
                className="px-6 py-4 flex items-center gap-3"
                style={{ borderLeft: `4px solid ${cat.color}` }}
              >
                <div
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <h3 className="font-bold text-brand-text text-base">{cat.category}</h3>
                <span className="ml-auto text-xs text-brand-text2">{cat.questions.length} soru</span>
              </div>

              {/* Questions */}
              <div className="divide-y divide-brand-border">
                {cat.questions.map((item, qIdx) => {
                  const key = `${catIdx}-${qIdx}`
                  const isOpen = !!openItems[key]
                  return (
                    <div key={qIdx} className="bg-white">
                      <button
                        onClick={() => toggle(catIdx, qIdx)}
                        className="w-full px-6 py-4 flex items-start justify-between gap-4 text-left hover:bg-brand-bg transition-colors"
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${key}`}
                      >
                        <span className="font-medium text-brand-text text-sm leading-relaxed">{item.q}</span>
                        <div
                          className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200"
                          style={{
                            backgroundColor: isOpen ? cat.color : '#eef6ed',
                            color: isOpen ? 'white' : cat.color,
                          }}
                        >
                          <svg
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>

                      <div
                        id={`faq-answer-${key}`}
                        className={`faq-content ${isOpen ? 'open' : ''}`}
                      >
                        <div className="px-6 pb-5">
                          <p className="text-sm text-brand-text2 leading-relaxed border-l-2 pl-3" style={{ borderColor: cat.color }}>
                            {item.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 bg-brand-dark rounded-2xl p-6 text-center text-white">
          <p className="text-white/80 mb-4 text-sm">
            Sorunuz burada cevap bulmadıysa uzman ekibimiz sizi bekliyor.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/905403363873"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-sm py-2.5"
            >
              WhatsApp&apos;tan Sor
            </a>
            <a href="tel:+905403363873" className="btn-secondary text-sm py-2.5 border-white/30 text-white hover:bg-white hover:text-brand-dark">
              +90 540 336 3873
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
