import { organizations } from './organizations'

const searchData = organizations.map((organization) => {

  const sections = Array.isArray(organization.sections)
    ? organization.sections
    : organization.category
      ? [organization.category]
      : []

  const isOrphan = sections.includes('orphans')
  const isAid = sections.includes('aids')

  let category = 'خدمات'

  if (isOrphan && isAid) {
    category = 'الأيتام والمساعدات'
  } else if (isOrphan) {
    category = 'تسجيل الأيتام'
  } else if (isAid) {
    category = 'المساعدات'
  }

  return {
    id: organization.id,

    name: organization.name,

    category,

    serviceType:
      organization.serviceType || '',

    status:
      organization.status || '',

    description:
      organization.description || '',

    notes:
      typeof organization.notes === 'string'
        ? organization.notes
        : '',

    logo:
      organization.logo || '',

    link:
      isOrphan
        ? `/orphans/${organization.slug}`
        : isAid
          ? `/aids/${organization.slug}`
          : '#',

    registrationUrl:
      organization.registrationUrl || '',

    website:
      organization.website || '',

    keywords:
      Array.isArray(organization.keywords)
        ? organization.keywords.join(' ')
        : organization.keywords || '',

    sections,
  }
})

export default searchData