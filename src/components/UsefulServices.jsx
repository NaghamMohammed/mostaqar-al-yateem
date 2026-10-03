import { Link } from 'react-router-dom'
import "../styles/UsefulServices.css";
import '../styles/UsefulServices.css' 

function UsefulServices({ currentSection }) {
  const services = [
    {
      id: 'aids',
      icon: '🤝',
      title: 'المساعدات الإنسانية',
      description:
        'الوصول إلى دليل الجهات وبرامج المساعدات والخدمات الإنسانية المتاحة.',
      type: 'internal',
      link: '/aids',
    },
    {
      id: 'orphans',
      icon: '👨‍👩‍👧',
      title: 'تسجيل ورعاية الأيتام',
      description:
        'التعرف على الجهات والبرامج المتاحة لتسجيل ورعاية الأيتام.',
      type: 'internal',
      link: '/orphans',
    },
    {
      id: 'jobs',
      icon: '💼',
      title: 'وظائف وفرص عمل',
      description:
        'يمكنك تصفح الوظائف وفرص العمل المتاحة عبر موقع beegaza.com.',
      type: 'external',
      link: 'https://www.beegaza.com/',
    },
  ]

  const visibleServices = services.filter(
    (service) => service.id !== currentSection
  )

  return (
    <section className="useful-services">
      <div className="useful-services-header">
        <span className="useful-services-label">
          خدمات إضافية
        </span>

        <h2>
          🌟 خدمات قد تهمك
        </h2>

        <p>
          يمكنك أيضًا الاطلاع على خدمات وروابط أخرى قد
          تكون مفيدة لك ولأسرتك.
        </p>
      </div>

      <div className="useful-services-grid">

        {visibleServices.map((service) => {

          const cardContent = (
            <>
              <div className="useful-service-icon">
                {service.icon}
              </div>

              <div className="useful-service-content">

                <h3>
                  {service.title}
                </h3>

                <p>
                  {service.description}
                </p>

                <span className="useful-service-link">
                  {service.type === 'external'
                    ? 'زيارة الموقع'
                    : 'استكشف الخدمة'}

                  {/* <span>
                    {service.type === 'external'
                      ? '↗'
                      : '←'}
                  </span> */}
                   <span>←</span>
                </span>

              </div>
            </>
          )

          if (service.type === 'external') {
            return (
              <a
                key={service.id}
                href={service.link}
                target="_blank"
                rel="noopener noreferrer"
                className="useful-service-card"
              >
                {cardContent}
              </a>
            )
          }

          return (
            <Link
              key={service.id}
              to={service.link}
              className="useful-service-card"
            >
              {cardContent}
            </Link>
          )
        })}

      </div>
    </section>
  )
}

export default UsefulServices