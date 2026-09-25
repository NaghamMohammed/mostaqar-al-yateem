import { Link } from 'react-router-dom'
import { organizations } from '../data/organizations'
import ScrollReveal from '../components/ScrollReveal'
import '../styles/Aids.css'

function Aids() {
  const aidPrograms = organizations.filter(
    (organization) =>
      Array.isArray(organization.sections) &&
      organization.sections.includes('aids')
  )

  return (
    <main className="aids-page aids-background">

      <ScrollReveal direction="up">
        <section className="aids-header">

          <span className="aids-header-label">
            دليل الخدمات الإنسانية
          </span>

          <h1>
            المساعدات الإنسانية
            <span>🌿</span>
          </h1>

          <p>
            أهم الجهات والمؤسسات التي تقدم المساعدات
            والخدمات الإنسانية، مع روابطها الرسمية
            ومعلومات الوصول إلى الخدمات.
          </p>

        </section>
      </ScrollReveal>

      <section className="aids-list">

        {aidPrograms.map((aid, index) => (

          <ScrollReveal
            key={aid.id}
            direction={index % 2 === 0 ? 'right' : 'left'}
            delay={index * 80}
          >

            <Link
              to={`/aids/${aid.slug}`}
              className="aid-card"
              aria-label={`عرض معلومات ${aid.name}`}
            >

              <div className="aid-logo-wrapper">

                {aid.logo ? (

                  <img
                    src={aid.logo}
                    alt={`شعار ${aid.name}`}
                    className="aid-logo"
                  />

                ) : (

                  <div className="aid-icon">
                    🤝
                  </div>

                )}

              </div>

              <div className="aid-card-content">

                {aid.status && (
                  <span className="aid-status">

                    <span className="aid-status-dot"></span>

                    {aid.status}

                  </span>
                )}

                <h2>
                  {aid.name}
                </h2>

                {aid.description && (
                  <p>
                    {aid.description}
                  </p>
                )}

              </div>

              <div className="aid-card-footer">

                <span className="card-action">
                  عرض معلومات الجهة
                  <span>←</span>
                </span>

              </div>

            </Link>

          </ScrollReveal>

        ))}

      </section>

      {aidPrograms.length === 0 && (

        <ScrollReveal direction="up">
          <section className="aid-empty-state">

            <div className="aid-empty-icon">
              🤝
            </div>

            <h2>
              لا توجد جهات مضافة حاليًا
            </h2>

            <p>
              سيتم إضافة الجهات وبرامج المساعدات
              عند توفرها.
            </p>

          </section>
        </ScrollReveal>

      )}

    </main>
  )
}

export default Aids