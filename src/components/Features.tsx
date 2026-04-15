import React from 'react';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  color: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, color }) => {
  return (
    <div className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
        <i className={`${icon} text-3xl text-white`}></i>
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
};

const Features: React.FC = () => {
  const features = [
    {
      icon: "fas fa-bolt",
      title: "سرعة فائقة",
      description: "تقنيات حديثة تضمن أداءً سريعاً واستجابة فورية لجميع عملياتك.",
      color: "bg-gradient-to-br from-blue-500 to-blue-600"
    },
    {
      icon: "fas fa-shield-alt",
      title: "أمان تام",
      description: "حماية متقدمة لبياناتك مع تشفير عالي المستوى ونسخ احتياطي يومي.",
      color: "bg-gradient-to-br from-green-500 to-emerald-600"
    },
    {
      icon: "fas fa-chart-line",
      title: "تحليلات ذكية",
      description: "تقارير مفصلة وتحليلات دقيقة تساعدك على اتخاذ القرارات الصحيحة.",
      color: "bg-gradient-to-br from-purple-500 to-pink-600"
    },
    {
      icon: "fas fa-users",
      title: "فريق دعم محترف",
      description: "دعم فني على مدار الساعة لمساعدتك في أي استفسار أو مشكلة.",
      color: "bg-gradient-to-br from-orange-500 to-red-600"
    },
    {
      icon: "fas fa-mobile-alt",
      title: "متجاوب بالكامل",
      description: "اعمل من أي جهاز - موبايل، تابلت، أو كمبيوتر - بتجربة سلسة.",
      color: "bg-gradient-to-br from-teal-500 to-cyan-600"
    },
    {
      icon: "fas fa-cloud-upload-alt",
      title: "تخزين سحابي",
      description: "وصول لبياناتك من أي مكان مع تخزين سحابي آمن وغير محدود.",
      color: "bg-gradient-to-br from-indigo-500 to-purple-600"
    }
  ];

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* رأس القسم */}
        <div className="text-center mb-12 md:mb-16">
          <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider">⭐ مميزاتنا</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-4">
            لماذا تختار منصتنا؟
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            نقدم لك مجموعة من المميزات التي تجعل عملك أكثر سهولة واحترافية
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* شبكة المميزات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>

        {/* شهادة عميل */}
        <div className="mt-20 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-8 md:p-10">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-shrink-0">
              <img 
                src="https://randomuser.me/api/portraits/women/68.jpg" 
                alt="Client"
                className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
              />
            </div>
            <div className="flex-1 text-center md:text-right">
              <div className="flex justify-center md:justify-end gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className="fas fa-star text-yellow-400"></i>
                ))}
              </div>
              <p className="text-gray-700 text-lg italic">
                "منصة رائعة غيرت طريقة عملي بالكامل. أنصح بها بشدة لأي شخص يبحث عن التميز!"
              </p>
              <p className="font-bold text-gray-800 mt-3">- سارة أحمد</p>
              <p className="text-sm text-gray-500">مديرة تسويق، شركة تك سوليوشنز</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;