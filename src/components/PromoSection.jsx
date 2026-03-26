import "./PromoSection.css";

const promos = [
  {
    icon: "🚚",
    title: "Bepul Yetkazib Berish",
    desc: "1 000 000 so'mdan yuqori buyurtmalarda bepul yetkazib berish",
    color: "#6c63ff",
  },
  {
    icon: "🛡️",
    title: "2 Yil Kafolat",
    desc: "Barcha mahsulotlarga rasmiy ishlab chiqaruvchi kafolati",
    color: "#a855f7",
  },
  {
    icon: "💳",
    title: "Bo'lib To'lash",
    desc: "0% foiz bilan 12 oyga bo'lib to'lash imkoniyati",
    color: "#ec4899",
  },
  {
    icon: "🔄",
    title: "14 Kun Qaytarish",
    desc: "Mahsulot yoqmasa 14 kun ichida bepul qaytarish",
    color: "#3b82f6",
  },
];

const PromoSection = () => {
  return (
    <section className="promo-section">
      <div className="promo-container">
        {promos.map((p, i) => (
          <div className="promo-card" key={i} style={{ "--p-color": p.color }}>
            <div className="promo-icon">{p.icon}</div>
            <div>
              <h4 className="promo-title">{p.title}</h4>
              <p className="promo-desc">{p.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PromoSection;
