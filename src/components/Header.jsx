import { useState, useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import searchData from '../data/searchData'
import logo from '../assets/logo.png'
import '../styles/Header.css'

function Header() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  const searchRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setSearchOpen(false)
        setSearchQuery('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener(
        'mousedown',
        handleClickOutside
      )
    }
  }, [])

  /*
   * =========================================================
   * توحيد البحث باللغة العربية
   * =========================================================
   */

  const normalizeArabic = (text = '') => {
    return String(text)
      .toLowerCase()
      .trim()
      .replace(/[ًٌٍَُِْـ]/g, '')
      .replace(/[أإآ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
  }

  const normalizedQuery = normalizeArabic(searchQuery)

  /*
   * =========================================================
   * نتائج البحث
   * =========================================================
   */

  const searchResults = normalizedQuery
    ? searchData.filter((item) => {
        const text = normalizeArabic(
          [
            item.name,
            item.category,
            item.serviceType,
            item.status,
            item.description,
            item.notes,
            item.keywords,
          ]
            .filter(Boolean)
            .join(' ')
        )

        return text.includes(normalizedQuery)
      })
    : []

  /*
   * =========================================================
   * إغلاق القائمة
   * =========================================================
   */

  const closeMenu = () => {
    setMenuOpen(false)
  }

  /*
   * =========================================================
   * إغلاق البحث
   * =========================================================
   */

  const closeSearch = () => {
    setSearchOpen(false)
    setSearchQuery('')
  }

  /*
   * =========================================================
   * فتح / إغلاق البحث
   * =========================================================
   */

  const handleSearchToggle = () => {
    setSearchOpen((current) => !current)

    if (searchOpen) {
      setSearchQuery('')
    }
  }

  return (
    <header className="header">

      {/* =====================================================
          الشعار
          ===================================================== */}

      <a
        href="/"
        className="logo"
        onClick={closeMenu}
        aria-label="مستقر اليتيم - الرئيسية"
      >
        <img
          src={logo}
          alt="مستقر اليتيم"
        />
      </a>


      {/* =====================================================
          قائمة الموقع
          ===================================================== */}

      <nav
        className={`nav ${menuOpen ? 'nav-open' : ''}`}
      >

        <NavLink
          to="/"
          end
          onClick={closeMenu}
          className={({ isActive }) =>
            isActive ? 'active' : ''
          }
        >
          الرئيسية
        </NavLink>


        <NavLink
          to="/aids"
          onClick={closeMenu}
          className={({ isActive }) =>
            isActive ? 'active' : ''
          }
        >
          المساعدات
        </NavLink>


        <NavLink
          to="/orphans"
          onClick={closeMenu}
          className={({ isActive }) =>
            isActive ? 'active' : ''
          }
        >
          تسجيل الأيتام
        </NavLink>


        {/* =================================================
            الوظائف
            ================================================= */}

        <a
          href="https://www.beegaza.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="jobs-nav-link"
          onClick={closeMenu}
          aria-label="وظائف وفرص عمل"
        >
           وظائف وفرص عمل
        </a>


        {/* =================================================
            من نحن
            ================================================= */}

        <a
          href="/#about"
          className="header-anchor-link"
          onClick={closeMenu}
        >
          من نحن
        </a>


        {/* =================================================
            تواصل معنا
            ================================================= */}

        <a
          href="/#help-section"
          className="header-anchor-link"
          onClick={closeMenu}
        >
          تواصل معنا
        </a>

      </nav>


      {/* =====================================================
          منطقة البحث
          ===================================================== */}

      <div
        className="search-wrapper"
        ref={searchRef}
      >

        <button
          type="button"
          className="search-button"
          onClick={handleSearchToggle}
          aria-label="فتح البحث"
          aria-expanded={searchOpen}
        >
          <span className="search-button-icon">
            🔍
            <span className="search-text">
              اضغط للبحث
            </span>
          </span>
        </button>


        {searchOpen && (
          <div className="search-container">

            <input
              type="text"
              value={searchQuery}
              onChange={(e) =>
                setSearchQuery(e.target.value)
              }
              placeholder="ابحث عن جهة أو خدمة..."
              autoFocus
              aria-label="البحث عن جمعية أو جهة أو خدمة"
            />


            {searchQuery && (
              <div className="search-results">

                {searchResults.length > 0 ? (

                  searchResults.map((result) => (

                    <a
                      key={result.id}
                      href={result.link}
                      className="search-result"
                      onClick={closeSearch}
                    >

                      {/* الشعار */}

                      <div className="search-result-logo">

                        {result.logo ? (

                          <img
                            src={result.logo}
                            alt=""
                          />

                        ) : (

                          <span>
                            🏢
                          </span>

                        )}

                      </div>


                      {/* اسم الجهة */}

                      <div className="search-result-name">

                        {result.name}

                        <span className="search-result-info">
                          {result.category}
                        </span>

                      </div>


                      {/* الوصف */}

                      <div className="search-result-description">

                        {result.description}

                      </div>

                    </a>

                  ))

                ) : (

                  <div className="no-search-results">
                    لا توجد نتائج مطابقة
                  </div>

                )}

              </div>
            )}

          </div>
        )}

      </div>


      {/* =====================================================
          زر القائمة في الهاتف
          ===================================================== */}

      <button
        type="button"
        className="mobile-menu-button"
        onClick={() =>
          setMenuOpen((current) => !current)
        }
        aria-label={
          menuOpen
            ? 'إغلاق القائمة'
            : 'فتح القائمة'
        }
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

    </header>
  )
}

export default Header