import { Link } from 'react-router-dom'
import { organizations } from '../data/organizations'
import ScrollReveal from '../components/ScrollReveal'
import '../styles/Orphans.css'

function Orphans() {
  const orphanPrograms = organizations.filter(
    (organization) =>
      Array.isArray(organization.sections) &&
      organization.sections.includes('orphans')
  )

  return (
    <main className="orphans-page orphans-background">

      {/* ==================================================
          رأس الصفحة
      ================================================== */}

      <ScrollReveal direction="up">
        <section className="orphans-header">

          <h2>
            تسجيل الأيتام 👶
          </h2>

          <p className="orphans-intro">
            نوفر لك روابط تسجيل الأيتام وبرامج الرعاية
            والكفالة المتاحة.
          </p>

        </section>
      </ScrollReveal>


      {/* ==================================================
          بطاقات الجهات
      ================================================== */}

      <div className="orphan-cards">

        {orphanPrograms.map((program, index) => (

          <ScrollReveal
            key={program.id}
            direction={index % 2 === 0 ? 'right' : 'left'}
            delay={index * 80}
          >

            <Link
              to={`/orphans/${program.slug}`}
              className="orphan-card"
              aria-label={`عرض تفاصيل ${program.name}`}
            >

              {/* الشعار */}

              {program.logo ? (
                <img
                  src={program.logo}
                  alt={`شعار ${program.name}`}
                  className="orphan-logo"
                />
              ) : (
                <span className="orphan-icon">
                  📝
                </span>
              )}


              {/* اسم الجهة */}

              <h3>
                {program.name}
              </h3>


              {/* الحالة */}

              {program.status && (
                <span className="orphan-status">
                  🟢 {program.status}
                </span>
              )}


              {/* الوصف */}

              {program.description && (
                <p>
                  {program.description}
                </p>
              )}


              {/* مساعد التسجيل */}

              {program.registrationType === 'yousef' && (
                <div className="registration-representative">

                  👤 التسجيل عبر{' '}

                  <strong>
                    {program.representativeName ||
                      'مساعد التسجيل'}
                  </strong>

                </div>
              )}


              {/* الإجراء */}

              <span className="card-action">
                عرض التفاصيل ←
              </span>

            </Link>

          </ScrollReveal>

        ))}

      </div>


      {/* ==================================================
          حالة عدم وجود جهات
      ================================================== */}

      {orphanPrograms.length === 0 && (
        <ScrollReveal direction="up">
          <div className="orphan-empty-state">

            <div className="orphan-empty-icon">
              📋
            </div>

            <h3>
              لا توجد جهات مضافة حاليًا
            </h3>

            <p>
              سيتم إضافة جهات وبرامج تسجيل الأيتام
              عند توفرها.
            </p>

          </div>
        </ScrollReveal>
      )}

    </main>
  )
}

export default Orphans