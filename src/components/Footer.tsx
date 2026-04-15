import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* معلومات الشركة */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <i className="fas fa-rocket text-2xl text-indigo-400"></i>
              <h3 className="text-xl font-bold">منصتي</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              نقدم حلولاً مبتكرة تساعد الشركات على النمو والتفوق في عصر الرقمنة.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h4 className="font-semibold text-lg mb-4">روابط سريعة</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">الرئيسية</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">عن المنصة</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">المميزات</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">الأسعار</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">المدونة</a></li>
            </ul>
          </div>

          {/* الدعم */}
          <div>
            <h4 className="font-semibold text-lg mb-4">الدعم</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">الأسئلة الشائعة</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">سياسة الخصوصية</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">شروط الاستخدام</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">مركز المساعدة</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">اتصل بنا</a></li>
            </ul>
          </div>

          {/* تواصل معنا */}
          <div>
            <h4 className="font-semibold text-lg mb-4">تواصل معنا</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-gray-400">
                <i className="fas fa-map-marker-alt w-5"></i>
                <span className="text-sm">دبي، الإمارات العربية المتحدة</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <i className="fas fa-envelope w-5"></i>
                <span className="text-sm">info@platform.com</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <i className="fas fa-phone w-5"></i>
                <span className="text-sm">+971 4 123 4567</span>
              </li>
            </ul>
          </div>
        </div>

        {/* حقوق النشر */}
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>© {currentYear} منصتي. جميع الحقوق محفوظة.</p>
          <div className="flex justify-center gap-4 mt-2">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">شروط الخدمة</a>
            <a href="#" className="hover:text-white transition-colors">إعدادات الكوكيز</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;