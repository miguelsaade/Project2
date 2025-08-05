import React, { useState } from "react";
import "./style.css";

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const slides = [
    {
      src: "/images/imag3.png",
      title: "الخبر الرئيسي",
      category: "مال وأعمال",
    },
    {
      src: "/images/newsimage2.png",
      title: "الخبر الثاني",
      category: "سياسة",
    },
    {
      src: "/images/newsimage3.png",
      title: "الخبر الثالث",
      category: "أمن",
    },
  ];

  const handleSearch = () => {
    alert("البحث عن: " + searchTerm);
  };

  return (
    <div dir="rtl">
      <div className="d-flex justify-content-between align-items-center px-3 py-3" dir="ltr" style={{ direction: "ltr" }}>
        <div className="d-flex justify-content-start align-items-center py-3 social-icons" style={{ direction: "ltr", paddingLeft: "40px" }}>
          <a href="https://www.facebook.com/Alahdath2/" target="_blank" rel="noreferrer">
            <img src="/images/facebookkk.png" alt="Facebook" style={{ height: "20px", margin: "0 10px" }} />
          </a>
          <a href="https://www.instagram.com/alahdath24" target="_blank" rel="noreferrer">
            <img src="/images/instagrammm.png" alt="Instagram" style={{ height: "20px", margin: "0 10px" }} />
          </a>
          <a href="https://www.youtube.com/channel/UChrMUOw1QyzOq2OUehbB60g?app=desktop" target="_blank" rel="noreferrer">
            <img src="/images/youtubeee.png" alt="YouTube" style={{ height: "20px", margin: "0 10px" }} />
          </a>
          <a href="https://x.com/alahdath24" target="_blank" rel="noreferrer">
            <img src="/images/twitterrr.png" alt="X" style={{ height: "20px", margin: "0 10px" }} />
          </a>
        </div>
      <div className="w-100 d-flex justify-content-center my-2">
  <img src="/images/img1.png" alt="Alahdath24 Logo" style={{ height: "60px" }} />
</div>
      </div>

      <div className="search-wrapper">
        <span className="search-icon"></span>
        <input
          type="text"
          className="styled-input"
          placeholder="ابحث..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />
      </div>

      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm sticky-top px-4 py-2">
        <div className="container-fluid d-flex justify-content-between align-items-center">
          <ul className="navbar-nav flex-row flex-wrap gap-3">
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar">الرئيسية</a></li>
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar/category/امن">امن</a></li>
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar/category/سياسة">سياسة</a></li>
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar/category/قضاء-وعدالة">قضاء وعدالة</a></li>
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar/category/مال-وأعمال">مال وأعمال</a></li>
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar/category/صحة">صحة</a></li>
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar/category/اقليميات">اقليميات</a></li>
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar/category/دوليات">دوليات</a></li>
            <li className="nav-item"><a className="nav-link" href="https://alahdath24.com/ar/category/تواصل-اجتماعي">تواصل اجتماعي</a></li>
             <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                المزيد
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item" href="https://alahdath24.com/ar/category/تربية-وثقافة">تربية وثقافة</a></li>
                <li><a className="dropdown-item" href="https://alahdath24.com/ar/category/أقلام-كاريكاتورية">أقلام كاريكاتورية</a></li>
                <li><a className="dropdown-item" href="https://alahdath24.com/ar/category/أقلام-حرة">أقلام حرة</a></li>
                <li><a className="dropdown-item" href="https://alahdath24.com/ar/category/من-الصحف">من الصحف</a></li>
                <li><a className="dropdown-item" href="https://alahdath24.com/ar/category/قصة-أغنية">قصة أغنية</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </nav>

      <div className="text-center whatsapp-banner my-3">
        <a href="https://chat.whatsapp.com/C31FrRDyoLqBctPgAh89KI" target="_blank" rel="noreferrer">
          <img src="/images/img2.png" alt="WhatsApp" />
        </a>
      </div>

      <div className="container-fluid my-4">
        <div className="row">
          <div className="col-md-8 position-relative carousel-container ">
            <img src={slides[currentSlide].src} alt="Slideshow" className="img-fluid carousel-image" />
            <div className="carousel-buttons">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className={`btn btn-outline-light btn-sm mx-1 ${currentSlide === index ? "btn-dark" : ""}`}
                  onClick={() => setCurrentSlide(index)}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            <div className="overlay-caption-box">
              <div className="category-badge">{slides[currentSlide].category}</div>
              <div className="title-box">{slides[currentSlide].title}</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="mb-3 news-title-header">
              <a href="https://alahdath24.com/ar" target="_blank" rel="noreferrer" className="news-title-link">
                <span className="news-title-text">آخر الأخبار</span>
                <span className="news-arrow">&lt;</span>
              </a>
            </div>
            <div className="mb-3 news-item"><span className="news-marker"></span><div><p className="mb-0 small">عدوان: "ما في لبناني برمز ولبناني بضعف"</p><p className="text-muted small">منذ دقيقتين</p></div></div>
            <div className="mb-3 news-item"><span className="news-marker"></span><div><p className="mb-0 small">بو صعب: قانون الانتخابات غير منصف</p><p className="text-muted small">منذ 3 دقائق</p></div></div>
            <div className="mb-3 news-item"><span className="news-marker"></span><div><p className="mb-0 small">لمفتي دريان يزور دمشق الأسبوع المقبل</p><p className="text-muted small">منذ 6 دقائق</p></div></div>
            <div className="mb-3 news-item"><span className="news-marker"></span><div><p className="mb-0 small">عقيص: بري يخالف إرادة الأكثرية المسيحية</p><p className="text-muted small">منذ 10 دقائق</p></div></div>
            <div className="mb-3 news-item"><span className="news-marker"></span><div><p className="mb-0 small">طيران مستمر في أجواء الزرارية والنبطية</p><p className="text-muted small">منذ 16 دقيقة</p></div></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;