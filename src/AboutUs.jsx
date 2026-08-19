import React from 'react';

function AboutUs() {
  return (
    <section className="about-us" id="about-us">
      <div className="about-us__grain" aria-hidden="true"></div>
      <div className="about-us__inner">
        <span className="eyebrow">Rooted in Care</span>
        <h2 className="about-us__heading">
          Every leaf has a story. <br />We help you grow it.
        </h2>
        <div className="about-us__grid">
          <p className="about-us__lead">
            Paradise Nursery started in a single greenhouse with one question:
            what would our homes feel like if they breathed? A decade later,
            we still hand-select every plant we ship, pot it in living soil,
            and send it to you with a note on exactly how to keep it thriving.
          </p>
          <ul className="about-us__facts">
            <li>
              <span className="about-us__fact-number">120+</span>
              <span className="about-us__fact-label">species in rotation</span>
            </li>
            <li>
              <span className="about-us__fact-number">48hr</span>
              <span className="about-us__fact-label">soil-to-doorstep window</span>
            </li>
            <li>
              <span className="about-us__fact-number">0</span>
              <span className="about-us__fact-label">pesticides, ever</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutUs;
