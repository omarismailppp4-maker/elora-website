const copy = {
  ar: {
    title: 'إلورا | أناقة تشبهك', announcement: 'توصيل مجاني للطلبات فوق ٣٠٠ ر.س', nav: ['المجموعة', 'قصتنا', 'تواصلي معنا'], bag: 'حقيبتك', heroEyebrow: 'مجموعة الموسم · ٢٠٢٦', heroTitle: 'أناقة<br /><em>تشبهك.</em>', heroDescription: 'قطع مختارة بعناية، لتضيف لمسة هادئة من الجمال إلى تفاصيل يومك.', heroButton: 'اكتشفي المجموعة', heroNote: 'صُنعت لتبقى، واختيرت لكِ', caption: 'هدوء في كل تفصيلة', values: ['ذوق هادئ', 'تفاصيل مقصودة', 'مصممة لأيامك'], collectionEyebrow: 'اختيارات إلورا', collectionTitle: 'الأكثر <em>حباً</em>', allProducts: 'تصفحي كل القطع', products: [['حقيبة لونا', 'الأكثر مبيعاً'], ['وشاح سول', 'إصدار محدود'], ['محفظة إيرا', 'جديد']], storyEyebrow: 'حكاية إلورا', storyTitle: 'الجمال في<br />ما <em>يبقى.</em>', storyText: 'نؤمن أن الأناقة الحقيقية لا تحتاج إلى ضجيج. لذلك نختار كل قطعة بخامة جميلة، وتفصيلة مدروسة، وإحساس يشبهك.', storyLink: 'تعرفي علينا أكثر', newsEyebrow: 'رسائل من إلورا', newsTitle: 'لحظات جميلة،<br /><em>في بريدك.</em>', emailLabel: 'بريدك الإلكتروني', subscribe: 'اشتركي', newsHint: 'ميزة الاشتراك ستتوفر قريباً.', footerTagline: 'تفاصيل صغيرة، أناقة تدوم.', instagram: 'إنستغرام', top: 'العودة للأعلى ↑', copyright: '© ٢٠٢٦ إلورا. جميع الحقوق محفوظة.'
  },
  en: {
    title: 'Elora | Elegance that feels like you', announcement: 'Complimentary delivery over SAR 300', nav: ['Collection', 'Our story', 'Contact us'], bag: 'Your bag', heroEyebrow: 'THE SEASON EDIT · 2026', heroTitle: 'Elegance<br /><em>like you.</em>', heroDescription: 'Thoughtfully chosen pieces to bring a quiet touch of beauty to your everyday.', heroButton: 'Explore the collection', heroNote: 'Made to last, chosen for you', caption: 'A quiet touch in every detail', values: ['Quietly refined', 'Thoughtful details', 'Made for your days'], collectionEyebrow: 'THE ELORA EDIT', collectionTitle: 'Most <em>loved</em>', allProducts: 'Explore all pieces', products: [['Luna bag', 'BEST SELLER'], ['Sol scarf', 'LIMITED EDITION'], ['Era wallet', 'NEW']], storyEyebrow: 'THE ELORA STORY', storyTitle: 'Beauty in<br />what <em>lasts.</em>', storyText: 'We believe true elegance does not need to be loud. We choose every piece for its beautiful materials, thoughtful details, and the way it feels like you.', storyLink: 'Get to know us', newsEyebrow: 'NOTES FROM ELORA', newsTitle: 'A little beauty,<br /><em>in your inbox.</em>', emailLabel: 'Your email address', subscribe: 'Subscribe', newsHint: 'Newsletter sign-up is coming soon.', footerTagline: 'Small details, lasting elegance.', instagram: 'Instagram', top: 'Back to top ↑', copyright: '© 2026 Elora. All rights reserved.'
  }
};
const setText = (selector, value) => { document.querySelector(selector).innerHTML = value; };
document.querySelector('.language-toggle').addEventListener('click', () => {
  const english = document.documentElement.lang === 'ar';
  const lang = english ? 'en' : 'ar';
  const t = copy[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = english ? 'ltr' : 'rtl';
  document.title = t.title;
  const button = document.querySelector('.language-toggle');
  button.textContent = english ? 'ع' : 'EN';
  button.setAttribute('aria-label', english ? 'Switch to Arabic' : 'Switch language');
  document.querySelector('.announcement > span:first-child').textContent = t.announcement;
  document.querySelectorAll('.desktop-nav a, .mobile-nav a').forEach((el, i) => el.textContent = t.nav[i % 3]);
  document.querySelector('.bag-link').childNodes[0].textContent = t.bag + ' ';
  setText('.hero-copy .eyebrow', t.heroEyebrow); setText('#hero-title', t.heroTitle);
  setText('.hero-description', t.heroDescription); setText('.hero-copy .button', t.heroButton + ' <span aria-hidden="true">←</span>');
  setText('.hero-note span:last-child', t.heroNote); setText('.image-caption span:last-child', t.caption);
  document.querySelectorAll('.values p:not([lang])').forEach((el, i) => el.textContent = t.values[i]);
  setText('.collection .eyebrow', t.collectionEyebrow); setText('.section-heading h2', t.collectionTitle);
  setText('.section-heading .text-link', t.allProducts + ' <span aria-hidden="true">←</span>');
  document.querySelectorAll('.product-meta h3').forEach((el, i) => el.textContent = t.products[i][0]);
  document.querySelectorAll('.product-tag').forEach((el, i) => el.textContent = t.products[i][1]);
  setText('.story-copy .eyebrow', t.storyEyebrow); setText('.story h2', t.storyTitle);
  document.querySelector('.story-copy>p:not(.eyebrow)').textContent = t.storyText;
  setText('.story-copy .text-link', t.storyLink + ' <span aria-hidden="true">←</span>');
  setText('.newsletter .eyebrow', t.newsEyebrow); setText('.newsletter h2', t.newsTitle);
  setText('.newsletter-form label', t.emailLabel); setText('.input-row button', t.subscribe + ' <span aria-hidden="true">←</span>');
  document.querySelector('.form-message').textContent = t.newsHint;
  document.querySelector('.site-footer>p').textContent = t.footerTagline;
  document.querySelector('.footer-links a:nth-child(2)').textContent = t.instagram;
  document.querySelector('.footer-links a:last-child').textContent = t.top;
  document.querySelector('.site-footer>small').textContent = t.copyright;
  document.querySelector('.hero-image').alt = english ? 'An elegant look in soft earth tones' : 'إطلالة أنيقة بدرجات ترابية ناعمة';
});
document.querySelector('#newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('.form-message').textContent = document.documentElement.lang === 'ar' ? 'ميزة الاشتراك ستتوفر قريباً.' : 'Newsletter sign-up is coming soon.';
});

