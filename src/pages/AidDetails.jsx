import { Link, useParams } from 'react-router-dom'
import { organizations } from '../data/organizations'

import UsefulServices from '../components/UsefulServices'

// AidDetails.jsx
import '../styles/AidDetails.css'

function AidDetails() {
  const { slug } = useParams()

  const aid = organizations.find((organization) => {
    const sections = Array.isArray(organization.sections)
      ? organization.sections
      : []

    return (
      organization.slug === slug &&
      sections.includes('aids')
    )
  })

  const mostRead = [
    {
      id: 1,
      title: 'أهم روابط المساعدات المتاحة للأسر',
      category: 'مساعدات',
      link: '/aids',
    },
    {
      id: 2,
      title: 'روابط تسجيل الأيتام والبرامج المتاحة',
      category: 'أيتام',
      link: '/orphans',
    },
    {
      id: 3,
      title: 'دليل الخدمات والمساعدات في غزة',
      category: 'خدمات',
      link: '/aids',
    },
    {
      id: 4,
      title: 'خدمات وروابط قد تهمك',
      category: 'خدمات',
      link: '/',
    },
  ]

  if (!aid) {
    return (
      <main className="aid-details-page">
        <section className="aid-not-found">
          <div className="aid-not-found-icon">
            🔍
          </div>

          <h2>الجهة غير موجودة</h2>

          <p>
            عذرًا، لم نتمكن من العثور على جهة
            المساعدات المطلوبة.
          </p>

          <Link
            to="/aids"
            className="aid-back-button"
          >
            ← العودة إلى المساعدات
          </Link>
        </section>
      </main>
    )
  }

  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : ''

  const shareTitle = `المساعدات - ${aid.name}`

  const whatsappShare =
    `https://wa.me/?text=${encodeURIComponent(
      `${shareTitle}\n${shareUrl}`
    )}`

  const facebookShare =
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      shareUrl
    )}`

  const telegramShare =
    `https://t.me/share/url?url=${encodeURIComponent(
      shareUrl
    )}&text=${encodeURIComponent(
      shareTitle
    )}`

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert('تم نسخ رابط الصفحة')
    } catch {
      alert(
        'تعذر نسخ الرابط، يمكنك نسخه من شريط العنوان'
      )
    }
  }

  return (
    <main className="aid-details-page">

      {/* =================================================
          إعلان علوي
          ================================================= */}

      <div className="ad-placeholder aid-top-ad">
        <span>مساحة إعلانية</span>
      </div>

      {/* =================================================
          التخطيط الرئيسي
          ================================================= */}

      <div className="aid-details-layout">

        {/* =================================================
            المحتوى الرئيسي
            ================================================= */}

        <div className="aid-main-content">

          <Link
            to="/aids"
            className="aid-back-link"
          >
            ← العودة إلى المساعدات
          </Link>

          {/* معلومات الجهة */}

          <section className="aid-details-header">

            <div className="aid-details-card">

              <div className="aid-details-logo-wrapper">

                {aid.logo ? (
                  <img
                    src={aid.logo}
                    alt={`شعار ${aid.name}`}
                    className="aid-details-logo"
                  />
                ) : (
                  <div className="aid-details-logo-placeholder">
                    🤝
                  </div>
                )}

              </div>

              <div className="aid-details-content">

                {aid.status && (
                  <span className="aid-details-status">
                    <span className="aid-status-dot"></span>
                    {aid.status}
                  </span>
                )}

                <h1>{aid.name}</h1>

                {aid.description && (
                  <p>{aid.description}</p>
                )}

              </div>

            </div>

          </section>

          {/* إعلان وسط الصفحة */}

          <div className="ad-placeholder aid-middle-ad">
            <span>مساحة إعلانية</span>
          </div>

          {/* =================================================
              الخدمة الرسمية
              ================================================= */}

          <section className="aid-services-section">

            <div className="aid-section-heading">

              <span className="section-label">
                الخدمة الرسمية
              </span>

              <h2>
                الوصول إلى المساعدة
              </h2>

            </div>

            <div className="aid-service-box">

              <div className="aid-service-icon">
                🌐
              </div>

              <div className="aid-service-content">

                <h3>
                  الوصول إلى خدمة {aid.name}
                </h3>

                <p>
                  يمكنك استخدام الرابط الرسمي أدناه
                  للوصول إلى الخدمة أو التسجيل أو
                  المعلومات المتعلقة بالمساعدات التي
                  تقدمها الجهة.
                </p>

                {aid.notes && (
                  <div className="aid-service-note">

                    <strong>
                      ملاحظة:
                    </strong>

                    <span>
                      {aid.notes}
                    </span>

                  </div>
                )}

                {/* =================================================
                    خدمات قد تهمك
                    ================================================= */}

                <UsefulServices currentSection="aids" />

                {/* =================================================
                    الرابط الرسمي للخدمة
                    ================================================= */}

                {aid.registrationUrl ? (

                  <a
                    href={aid.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aid-official-button"
                  >
                    فتح رابط الخدمة
                    <span>←</span>
                  </a>

                ) : (

                  <div className="aid-no-registration">
                    لا يوجد رابط خدمة مباشر متاح حاليًا.
                  </div>

                )}

              </div>

            </div>

          </section>

          {/* =================================================
              قنوات التواصل
              ================================================= */}

          {aid.contact && (
            <section className="aid-contact-section">

              <div className="aid-section-heading">

                <span className="section-label">
                  التواصل
                </span>

                <h2>
                  قنوات التواصل
                </h2>

              </div>

              <div className="aid-contact-card">

                {aid.contact.phone && (
                  <a
                    href={`tel:${aid.contact.phone}`}
                    className="aid-contact-item"
                  >
                    <span className="aid-contact-icon">
                      ☎️
                    </span>

                    <span>
                      <strong>الهاتف</strong>

                      <small>
                        {aid.contact.phone}
                      </small>
                    </span>
                  </a>
                )}

                {aid.contact.whatsapp && (
                  <a
                    href={aid.contact.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="aid-contact-item"
                  >
                    <span className="aid-contact-icon">
                      💬
                    </span>

                    <span>
                      <strong>واتساب</strong>

                      <small>
                        التواصل عبر واتساب
                      </small>
                    </span>
                  </a>
                )}

                {aid.contact.email && (
                  <a
                    href={`mailto:${aid.contact.email}`}
                    className="aid-contact-item"
                  >
                    <span className="aid-contact-icon">
                      ✉️
                    </span>

                    <span>
                      <strong>
                        البريد الإلكتروني
                      </strong>

                      <small>
                        {aid.contact.email}
                      </small>
                    </span>
                  </a>
                )}

              </div>

            </section>
          )}

          {/* =================================================
              الموقع الرسمي
              ================================================= */}

          {aid.website && (
            <section className="aid-official-section">

              <div className="aid-section-heading">

                <span className="section-label">
                  المصدر الرسمي
                </span>

                <h2>
                  الموقع الرسمي للجهة
                </h2>

              </div>

              <div className="aid-official-card">

                <div className="aid-official-icon">
                  🏛️
                </div>

                <div className="aid-official-content">

                  <h3>
                    {aid.name}
                  </h3>

                  <p>
                    يمكنك الرجوع إلى الموقع الرسمي
                    للحصول على أحدث المعلومات والتحديثات
                    الخاصة بالجهة وبرامجها.
                  </p>

                </div>

                <a
                  href={aid.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aid-website-button"
                >
                  زيارة الموقع الرسمي
                  <span>↗</span>
                </a>

              </div>

            </section>
          )}

          {/* =================================================
              التنويه
              ================================================= */}

          <section className="aid-notice">

            <div className="aid-notice-icon">
              ℹ️
            </div>

            <div>

              <strong>
                تنويه مهم
              </strong>

              <p>
                مستقر اليتيم هو دليل للمعلومات والروابط فقط،
                ولا يمثل الجهة المذكورة ولا يتولى تقديم
                المساعدة نيابةً عنها، ولا يضمن قبول أي طلب
                أو الاستفادة من أي خدمة. يرجى مراجعة الجهة
                الرسمية لمعرفة الشروط والتفاصيل المحدثة.
              </p>

            </div>

          </section>

        </div>

        {/* =================================================
            Sidebar
            ================================================= */}

        <aside className="aid-sidebar">

          {/* إعلان */}

          <div className="sidebar-ad-wrapper">

            <div className="sidebar-block-title">
              إعلان
            </div>

            <div className="ad-placeholder sidebar-ad">
              <span>مساحة إعلانية</span>
            </div>

          </div>

          {/* مشاركة */}

          <section className="sidebar-card share-card">

            <div className="sidebar-card-heading">

              <span className="sidebar-card-icon">
                ↗
              </span>

              <div>

                <span>
                  شارك الصفحة
                </span>

                <h3>
                  مشاركة الرابط
                </h3>

              </div>

            </div>

            <p className="share-description">
              ساعد غيرك في الوصول إلى معلومات
              المساعدة ومشاركة الرابط مع من يحتاجه.
            </p>

            <div className="share-buttons">

              <a
                href={whatsappShare}
                target="_blank"
                rel="noopener noreferrer"
                className="share-button whatsapp"
              >
                <span>💬</span>
                واتساب
              </a>

              <a
                href={facebookShare}
                target="_blank"
                rel="noopener noreferrer"
                className="share-button facebook"
              >
                <span>f</span>
                فيسبوك
              </a>

              <a
                href={telegramShare}
                target="_blank"
                rel="noopener noreferrer"
                className="share-button telegram"
              >
                <span>➤</span>
                تيليجرام
              </a>

            </div>

            <button
              type="button"
              onClick={copyLink}
              className="copy-link-button"
            >
              🔗 نسخ رابط الصفحة
            </button>

          </section>

          {/* =================================================
              الأكثر قراءة
              ================================================= */}

          <section className="sidebar-card most-read-card">

            <div className="sidebar-card-heading">

              <span className="sidebar-card-icon">
                🔥
              </span>

              <div>

                <span>
                  الأكثر قراءة
                </span>

                <h3>
                  الأكثر قراءة
                </h3>

              </div>

            </div>

            <div className="most-read-list">

              {mostRead.map((item, index) => (

                <Link
                  key={item.id}
                  to={item.link}
                  className="most-read-item"
                >

                  <span className="most-read-number">
                    {index + 1}
                  </span>

                  <div className="most-read-content">

                    <span className="most-read-category">
                      {item.category}
                    </span>

                    <h4>
                      {item.title}
                    </h4>

                  </div>

                </Link>

              ))}

            </div>

          </section>

          {/* إعلان إضافي */}

          <div className="ad-placeholder sidebar-ad sidebar-bottom-ad">
            <span>
              مساحة إعلانية
            </span>
          </div>

        </aside>

      </div>

    </main>
  )
}

export default AidDetails