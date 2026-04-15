import React from 'react';

const Hero: React.FC = () => {
  const scrollToCTA = () => {
    const ctaSection = document.getElementById('cta-section');
    ctaSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
      {/* خلفية متحركة */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-white rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute bottom-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 lg:py-32">
        <div className="text-center">
          {/* شارة صغيرة */}
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium">✨ متاح الآن | نسخة تجريبية مجانية</span>
          </div>

          {/* العنوان الرئيسي */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            حلول ذكية لـ
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
              مستقبل أعمالك
            </span>
          </h1>

          {/* الوصف */}
          <p className="text-lg md:text-xl text-indigo-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            منصة متكاملة تساعدك على تنمية أعمالك وزيادة إنتاجيتك. انضم إلى آلاف العملاء الذين يثقون بحلولنا المبتكرة.
          </p>

          {/* أزرار CTA */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={scrollToCTA}
              className="group relative px-8 py-4 bg-white text-indigo-600 font-bold rounded-full shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <span>ابدأ الآن مجاناً</span>
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            
            <button className="px-8 py-4 bg-transparent border-2 border-white/30 hover:border-white/60 rounded-full font-semibold hover:bg-white/10 transition-all duration-300">
              شاهد العرض التوضيحي
            </button>
          </div>

          {/* إحصائيات سريعة */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 max-w-3xl mx-auto mt-16 pt-8 border-t border-white/20">
            <div>
              <div className="text-2xl md:text-3xl font-bold">10K+</div>
              <div className="text-sm text-indigo-200">عميل نشط</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-bold">99%</div>
              <div className="text-sm text-indigo-200">رضا العملاء</div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-2xl md:text-3xl font-bold">24/7</div>
              <div className="text-sm text-indigo-200">دعم فني</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;