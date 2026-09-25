import { Link, useParams } from 'react-router-dom'
import {
  organizations,
  registrationHelper,
} from '../data/organizations'

import UsefulServices from '../components/UsefulServices'

// OrphanDetails.jsx
import '../styles/OrphanDetails.css'

function OrphanDetails() {
  const { slug } = useParams()

  const organization = organizations.find(
    (item) =>
      item.slug === slug &&
      Array.isArray(item.sections) &&
      item.sections.includes('orphans')
  )

  /*
   * يمكن لاحقًا نقل هذه البيانات إلى ملف مستقل
   * أو إلى Supabase عند الانتقال إلى مرحلة قاعدة البيانات.
   */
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

  if (!organization) {
    return (
      <main className="orphan-details-page">
        <section className="orphan-not-found">
          <div className="orphan-not-found-icon">
            🔍
          </div>

          <h2>الجهة غير موجودة</h2>

          <p>
            عذرًا، لم نتمكن من العثور على جهة تسجيل الأيتام
            المطلوبة.
          </p>

          <Link
            to="/orphans"
            className="orphan-back-button"
          >
            ← العودة إلى تسجيل الأيتام
          </Link>
        </section>
      </main>
    )
  }

  /*
   * رابط المشاركة الحالي
   */
  const shareUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : ''

  const shareTitle = `تسجيل الأيتام - ${organization.name}`

  const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
    `${shareTitle}\n${shareUrl}`
  )}`

  const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    shareUrl
  )}`

  const telegramShare = `https://t.me/share/url?url=${encodeURIComponent(
    shareUrl
  )}&text=${encodeURIComponent(shareTitle)}`

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      alert('تم نسخ رابط الصفحة')
    } catch {
      alert('تعذر نسخ الرابط، يمكنك نسخه من شريط العنوان')
    }
  }

  return (
    <main className="orphan-details-page">

      {/* =====================================================
          الإعلان العلوي
          ===================================================== */}

      <div className="ad-placeholder orphan-top-ad">
        <span>مساحة إعلانية</span>
      </div>

      {/* =====================================================
          التخطيط الرئيسي
          ===================================================== */}

      <div className="orphan-details-layout">

        {/* ===================================================
            المحتوى الرئيسي
            =================================================== */}

        <div className="orphan-main-content">

          <section className="orphan-details-header">

            <Link
              to="/orphans"
              className="orphan-back-link"
            >
              ← العودة إلى تسجيل الأيتام
            </Link>

            <div className="orphan-details-card">

              <div className="orphan-details-logo-wrapper">
                {organization.logo ? (
                  <img
                    src={organization.logo}
                    alt={`شعار ${organization.name}`}
                    className="orphan-details-logo"
                  />
                ) : (
                  <div className="orphan-details-logo-placeholder">
                    📝
                  </div>
                )}
              </div>

              <div className="orphan-details-content">

                {organization.status && (
                  <span className="orphan-details-status">
                    🟢 {organization.status}
                  </span>
                )}

                <h1>{organization.name}</h1>

                {organization.description && (
                  <p>{organization.description}</p>
                )}

              </div>

            </div>
          </section>

          {/* =================================================
              التسجيل
              ================================================= */}

          <section className="orphan-registration-section">

            <div className="orphan-section-heading">
              <span className="section-label">
                التسجيل
              </span>

              <h2>كيفية التسجيل</h2>
            </div>

            <div className="orphan-registration-box">

              <div className="orphan-registration-icon">
                📝
              </div>

              <div className="orphan-registration-content">

                <h3>
                  التسجيل لدى {organization.name}
                </h3>

                <p>
                  يمكنك استخدام الرابط الرسمي أدناه للوصول
                  إلى نموذج التسجيل أو الخدمة التابعة للجهة.
                </p>

                {organization.notes && (
                  <div className="orphan-registration-note">
                    <strong>ملاحظة:</strong>

                    <span>
                      {organization.notes}
                    </span>
                  </div>
                )}

                {/* =================================================
                    خدمات قد تهمك
                    ================================================= */}

                <UsefulServices currentSection="orphans" />

                {/* =================================================
                    رابط التسجيل الرسمي
                    ================================================= */}

                {organization.registrationUrl ? (
                  <a
                    href={organization.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="orphan-registration-button"
                  >
                    فتح رابط التسجيل
                    <span>←</span>
                  </a>
                ) : (
                  <div className="orphan-no-registration">
                    لا يوجد رابط تسجيل مباشر متاح حاليًا.
                  </div>
                )}

              </div>

            </div>

          </section>

          {/* =================================================
              شروط الأهلية
              ================================================= */}

          {organization.eligibility &&
            organization.eligibility.length > 0 && (
              <section className="orphan-info-section">

                <div className="orphan-section-heading">
                  <span className="section-label">
                    الأهلية
                  </span>

                  <h2>شروط الاستفادة</h2>
                </div>

                <div className="orphan-info-card">

                  <ul className="orphan-info-list">

                    {organization.eligibility.map(
                      (item, index) => (
                        <li key={index}>
                          <span>✓</span>
                          <p>{item}</p>
                        </li>
                      )
                    )}

                  </ul>

                </div>

              </section>
            )}

          {/* =================================================
              المستندات
              ================================================= */}

          {organization.requirements &&
            organization.requirements.length > 0 && (
              <section className="orphan-info-section">

                <div className="orphan-section-heading">
                  <span className="section-label">
                    المستندات
                  </span>

                  <h2>المستندات المطلوبة</h2>
                </div>

                <div className="orphan-info-card">

                  <ul className="orphan-info-list">

                    {organization.requirements.map(
                      (item, index) => (
                        <li key={index}>
                          <span>📄</span>
                          <p>{item}</p>
                        </li>
                      )
                    )}

                  </ul>

                </div>

              </section>
            )}

          {/* =================================================
              مساعدة التسجيل
              ================================================= */}

          {registrationHelper && (
            <section className="registration-help-section">

              <div className="registration-help-card">

                <div className="registration-help-icon">
                  🤝
                </div>

                <div className="registration-help-content">

                  <span className="section-label">
                    مساعدة في التسجيل
                  </span>

                  <h2>
                    هل تحتاج مساعدة في التسجيل؟
                  </h2>

                  <p>
                    إذا كنت لا تعرف كيفية التسجيل أو تواجه
                    صعوبة في استخدام نموذج التسجيل، يمكنك
                    التواصل مع موظف يساعدك في إتمام عملية
                    التسجيل.
                  </p>

                  <div className="registration-helper-info">

                    <div className="registration-helper-avatar">
                      👤
                    </div>

                    <div>
                      <strong>
                        {registrationHelper.name}
                      </strong>

                      <span>
                        مساعد في إجراءات التسجيل
                      </span>
                    </div>

                  </div>

                  <a
                    href={registrationHelper.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="registration-whatsapp-button"
                  >
                    <span>💬</span>
                    التواصل عبر واتساب
                    <span>←</span>
                  </a>

                </div>

              </div>

            </section>
          )}

          {/* =================================================
              إعلان داخل المحتوى
              ================================================= */}

          <div className="ad-placeholder orphan-middle-ad">
            <span>مساحة إعلانية</span>
          </div>

          {/* =================================================
              المصدر الرسمي
              ================================================= */}

          {(organization.website ||
            organization.registrationUrl) && (
            <section className="orphan-official-section">

              <div className="orphan-section-heading">

                <span className="section-label">
                  المصدر الرسمي
                </span>

                <h2>
                  الموقع والروابط الرسمية
                </h2>

              </div>

              <div className="orphan-official-card">

                <div className="orphan-official-icon">
                  🌐
                </div>

                <div className="orphan-official-content">

                  <h3>
                    {organization.name}
                  </h3>

                  <p>
                    يمكنك الرجوع إلى المصدر الرسمي للحصول
                    على أحدث المعلومات والتحديثات.
                  </p>

                </div>

                {organization.website && (
                  <a
                    href={organization.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="orphan-official-button"
                  >
                    زيارة الموقع الرسمي
                    <span>↗</span>
                  </a>
                )}

              </div>

            </section>
          )}

          {/* =================================================
              تنويه
              ================================================= */}

          <section className="orphan-notice">

            <div className="orphan-notice-icon">
              ℹ️
            </div>

            <div>

              <strong>تنويه مهم</strong>

              <p>
                مستقر اليتيم هو دليل للمعلومات والروابط فقط،
                ولا يمثل الجهة المذكورة ولا يتولى عملية
                التسجيل نيابةً عنها، ولا يضمن قبول أي طلب
                أو الاستفادة من أي برنامج. يرجى مراجعة
                الجهة الرسمية لمعرفة الشروط والتفاصيل
                المحدثة.
              </p>

            </div>

          </section>

        </div>

        {/* ===================================================
            الشريط الجانبي
            =================================================== */}

        <aside className="orphan-sidebar">

          {/* إعلان */}

          <div className="sidebar-ad-wrapper">

            <div className="sidebar-block-title">
              <span>إعلان</span>
            </div>

            <div className="ad-placeholder sidebar-ad">
              <span>مساحة إعلانية</span>
            </div>

          </div>

          {/* =================================================
              مشاركة الرابط
              ================================================= */}

          <section className="sidebar-card share-card">

            <div className="sidebar-card-heading">
              <span className="sidebar-card-icon">
                ↗
              </span>

              <div>
                <span>شارك الصفحة</span>
                <h3>مشاركة الرابط</h3>
              </div>
            </div>

            <p className="share-description">
              ساعد غيرك في الوصول إلى معلومات التسجيل
              ومشاركة الرابط مع من يحتاجه.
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
                <span>الأكثر قراءة</span>
                <h3>الأكثر قراءة</h3>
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
            <span>مساحة إعلانية</span>
          </div>

        </aside>

      </div>

    </main>
  )
}

export default OrphanDetails