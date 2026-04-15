import React, { useState } from 'react';

const CTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes('@')) {
      setSubmitted(true);
      setEmail('');
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <section id="cta-section" className="py-20 md:py-28 relative overflow-hidden">
      {/* خلفية جذابة */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500"></div>
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-300 rounded-full filter blur-3xl"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl">
          <i className="fas fa-gem text-5xl text-yellow-300 mb-6"></i>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            جاهز لبدء رحلتك نحو النجاح؟
          </h2>
          <p className="text-lg md:text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            انضم إلى آلاف العملاء الذين يثقون بمنصتنا. ابدأ تجربتك المجانية لمدة 14 يوماً، لا حاجة لبطاقة ائتمان.
          </p>

          {/* نموذج الاشتراك */}
          <form onSubmit={handleSubmit} className="max-w-md mx-auto mb-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-1 px-6 py-3 rounded-full text-gray-800 focus:outline-none focus:ring-4 focus:ring-white/30 bg-white outline-2"
                required
              />
              <button
                type="submit"
                className="px-8 py-3 bg-white text-indigo-600 font-bold rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                ابدأ مجاناً
              </button>
            </div>
          </form>

          {submitted && (
            <div className="text-green-200 bg-green-800/50 rounded-lg p-3 inline-block animate-fade-up">
              <i className="fas fa-check-circle ml-2"></i>
              شكراً! سيتم التواصل معك قريباً
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-6 text-sm text-indigo-200 mt-6">
            <div className="flex items-center gap-2">
              <i className="fas fa-check-circle text-green-300"></i>
              <span>نسخة تجريبية 14 يوم</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-check-circle text-green-300"></i>
              <span>دعم فني 24/7</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-check-circle text-green-300"></i>
              <span>إلغاء في أي وقت</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;