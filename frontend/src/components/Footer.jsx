import React from 'react';
import { useLanguage } from '../context/LanguageContext.jsx';

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white mt-12">
      {/* Footer Top */}
      <div
        className="py-6 px-4 text-center text-sm text-gray-400 hover:text-gray-200 cursor-pointer transition"
      >
        {t('footer.backToTop')}
      </div>

      {/* Footer Content */}
      <div className="bg-gray-800 py-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div>
            <h4 className="font-bold mb-4 text-white">{t('footer.getToKnowUs')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">{t('footer.aboutAmazon')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.careers')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.pressReleases')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.amazonScience')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">{t('footer.connectWithUs')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">{t('footer.facebook')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.twitter')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.instagram')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.linkedin')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">{t('footer.makeMoney')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">{t('footer.sellOnAmazon')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.sellAccelerator')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.affiliate')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.advertise')}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">{t('footer.paymentProducts')}</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition">{t('footer.businessCard')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.shopWithPoints')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.reloadBalance')}</a></li>
              <li><a href="#" className="hover:text-white transition">{t('footer.currencyConverter')}</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-gray-700 my-6" />

        {/* Footer Bottom */}
        <div className="text-center text-sm text-gray-400 space-y-4">
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="#" className="hover:text-white transition">{t('footer.aws')}</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition">{t('footer.audible')}</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition">{t('footer.primeVideo')}</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition">{t('footer.primeReading')}</a>
          </div>
          
          <div className="pt-4 border-t border-gray-700">
            <p className="mb-4">
              {t('footer.rights')}<br />
              {t('footer.builtWith')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
