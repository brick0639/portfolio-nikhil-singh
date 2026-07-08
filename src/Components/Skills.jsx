import React from 'react'
import SlickSlider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export default function SkillList() {
  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      { breakpoint: 900, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } }
    ]
  }

  const Slider = SlickSlider.default ? SlickSlider.default : SlickSlider

  return (
    <section className="skills-section">
      <h1 className="section-title">My Skills</h1>

      <Slider {...settings}>
        <div>
          <div className="skill-card skill-card--warm">
            <img src="https://img.icons8.com/color/96/html-5--v1.png" alt="HTML" />
            <h2>HTML</h2>
          </div>
        </div>

        <div>
          <div className="skill-card skill-card--cool">
            <img src="https://img.icons8.com/color/96/css3.png" alt="CSS" />
            <h2>CSS</h2>
          </div>
        </div>

        <div>
          <div className="skill-card skill-card--warm">
            <img src="https://img.icons8.com/?size=96&id=TpULddJc4gTh&format=png" alt="C++" />
            <h2>C++</h2>
          </div>
        </div>

        <div>
          <div className="skill-card skill-card--cool">
            <img src="https://img.icons8.com/color/96/javascript--v1.png" alt="JavaScript" />
            <h2>JavaScript</h2>
          </div>
        </div>

        <div>
          <div className="skill-card skill-card--warm">
            <img src="https://img.icons8.com/color/96/react-native.png" alt="React" />
            <h2>React</h2>
          </div>
        </div>

        <div>
          <div className="skill-card skill-card--cool">
            <img src="https://img.icons8.com/color/96/python--v1.png" alt="Python" />
            <h2>Python</h2>
          </div>
        </div>
      </Slider>
    </section>
  )
}