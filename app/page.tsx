
import ScrollNav from "@/components/ScrollNav";

const experiences = [
  {
    day: "01",
    date: "DAY ONE",
    title: "A First Look Into the IT Industry",
    description:
      "Our educational tour began with visits to two technology companies. It was our first opportunity to observe professional IT environments and learn more about how companies operate.",
    visits: [
      {
        number: "01",
        name: "Mariosoft Solutions, Inc.",
        description:
          "At Mariosoft Solutions, we saw how understanding business needs guides the development of practical, user-friendly software. Using industry-standard frameworks, the team builds reliable applications that streamline tasks and improve day-to-day operational efficiency..",
        image: "/images/day1-mariosoft.jpg",
      },
      {
        number: "02",
        name: "Cubeworks Technology Consulting and Solutions, Inc.",
        description:
          "At Cubeworks, we learned how the company combines IIoT, automation, software development, AI, and systems integration to connect equipment and data. This integration enables organizations to monitor processes, gain actionable insights, and make smarter decisions to solve industrial challenges..",
        image: "/images/day1-cubeworks.jpg",
      },
    ],
  },
  {
    day: "02",
    date: "DAY TWO",
    title: "Technology and Anjo World",
    description:
      "The second day continued our learning journey with two company visits, followed by an exciting adventure at Anjo World.",
    visits: [
      {
        number: "01",
        name: "Rivan IT Cebu",
        description:
          "On the second day, we visited Rivan IT, where we learned the fundamentals of setting up computer networks and installing fiber-optic cabling for high-speed data transmission. The visit gave us a practical look at the technical skills and infrastructure needed to keep modern networks running reliably.",
        image: "/images/day2-rivan-it.jpg",
      },
      {
        number: "02",
        name: "Mata Technologies, Inc.",
        description:
          "At Mata Technologies, we explored VR maps, 3D/360° virtual tours, and interactive digital experiences created for tourism, real estate, and enterprise clients. The team showed how these immersive tools allow users to explore destinations and properties remotely, enhancing visualization and customer engagement.",
        image: "/images/day2-mata-technologies.jpeg",
      },
    ],
    sideQuest: {
      title: "Anjo World",
      subtitle: "The adventure side quest",
      description:
        "After our company visits, we took time to enjoy the attractions at Anjo World. We experienced the thrill of the Roller Coaster and Boomerang rides, then explored the snowy atmosphere of Snow World.",
      images: [
        {
          src: "/images/anjo-world-rollercoaster.jpg",
          label: "Roller Coaster",
        },
        {
          src: "/images/anjo-world-boomerang.jpg",
          label: "Boomerang",
        },
        {
          src: "/images/anjo-world-snow-world.jpeg",
          label: "Snow World",
        },
      ],
    },
  },
  {
    day: "03",
    date: "DAY THREE",
    title: "Technology and Landmarks",
    description:
      "Our final day combined professional learning, Cebu's rich history, and an exploration of science and astronomy.",
    visits: [
      {
        number: "01",
        name: "Sansan Global Development Center, Inc.",
        description:
          "At Sansan Global, we learned how the team plans, builds, and maintains cloud-based business software for its Japanese parent company, Sansan, Inc. They also shared their roadmap for expanding these digital transformation tools internationally, highlighting the key role of local engineering talent in scaling global products.",
        image: "/images/day3-sansan-global.jpg",
      },
      {
        number: "02",
        name: "PAGASA Visayas Planetarium",
        description:
          "At the PAGASA Visayas Planetarium, we watched an immersive dome presentation showcasing the solar system, celestial movements, and the structure of space. It offered a memorable look at astronomy and science education, providing a refreshing balance to our technology-focused visits.",
        image: "/images/pagasa-planetarium.jpg",
      },
    ],
    sideQuest: {
      title: "Discovering Cebu's Heritage",
      subtitle: "A historical side quest",
      description:
        "After our first company visit, we explored two iconic Cebu landmarks and appreciated the city's historical and cultural heritage.",
      images: [
        {
          src: "/images/magellans-cross.jpg",
          label: "Magellan's Cross",
        },
        {
          src: "/images/basilica-santo-nino.jpg",
          label: "Basilica Minore del Santo Niño",
        },
      ],
    },
  },
];

const skills = [
  "Web Development",
  "UI / UX Design",
  "Problem Solving",
  "Technology Exploration",
  "Team Collaboration",
  "Technical Learning",
];


const featured = [
  {
    number: "01",
    title: "IT INDUSTRY",
    subtitle: "Company visits",
    image: "/images/day2-rivan-it.jpg",
    alt: "First day company visit",
  },
  {
    number: "02",
    title: "ADVENTURE",
    subtitle: "Anjo World",
    image: "/images/anjo-world-snow-world.jpeg",
    alt: "Anjo World adventure",
  },
  {
    number: "03",
    title: "HERITAGE",
    subtitle: "Cebu landmarks",
    image: "/images/magellans-cross.jpg",
    alt: "Cebu historical landmark",
  },
];

export default function Home() {
  return (
    <main>
      <ScrollNav />
      <section className="hero" id="home">
  <div className="hero-content">
    <div className="hero-marquee" aria-hidden="true">
      <div className="hero-marquee-track">
        <span>EDAYAN • RICHARD • EDAYAN • </span>
        <span>EDAYAN • RICHARD • EDAYAN • </span>
      </div>
    </div>
    <div className="profile-hover-card" tabIndex={0}>
      <img
        src="/images/profile.png"
        alt="My profile"
        className="profile-main-image"
      />
      <div className="profile-details">
        <p className="profile-label">HELLO, I'M</p>
        <h1>Richard Edayan</h1>
        <p>
          IT Student • Aspiring Developer
        </p>
        <p className="profile-description">
          Passionate about technology, web development,
          and discovering new experiences.
        </p>
        <a href="#about" className="profile-button">
          More About Me ↗
        </a>
      </div>
    </div>

    <div className="hero-bottom-label">
      <span>IT STUDENT</span>

      <span>2026</span>
    </div>

  </div>
</section>
      <section className="section-wrap featured" id="experiences">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / THE HIGHLIGHTS</p>
            <h2>
              Selected Experiences<span>.</span>
            </h2>
          </div>
        </div>

        <div className="experience-grid">
          {featured.map((item) => (
            <a
              className="experience-card"
              href="#journey"
              key={item.number}
            >
              <div className="experience-image">
                <img src={item.image} alt={item.alt} />
                <span className="image-arrow">↗</span>
              </div>

              <div className="experience-card-info">
                <span className="card-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>

                <span className="card-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="journey section-wrap" id="journey">
        <div className="section-heading">
          <div>
            <p className="eyebrow">02 / THE TIMELINE</p>
            <h2>
              Three Days in Cebu<span>.</span>
            </h2>
          </div>

          <p className="heading-note">
            Every stop had a story.
            <br />
            Every experience had a lesson.
          </p>
        </div>

        <div className="timeline">
          {experiences.map((day) => (
            <article className="day-block" key={day.day}>
              <div className="day-marker">
                <span>{day.day}</span>
                <small>{day.date}</small>
              </div>

              <div className="day-content">
                <p className="eyebrow">
                  EDUCATIONAL TOUR / {day.date}
                </p>

                <h3>{day.title}</h3>

                <p className="day-description">
                  {day.description}
                </p>

                <div className="visit-grid">
                  {day.visits.map((visit) => (
                    <div className="visit-card" key={visit.number}>
                      <div className="visit-image">
                        <img
                          src={visit.image}
                          alt={visit.name}
                        />
                        <span>{visit.number}</span>
                      </div>

                      <div className="visit-info">
                        <h4>{visit.name}</h4>
                        <p>{visit.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {day.sideQuest && (
                  <div className="side-quest">
                    <div className="side-quest-heading">
                      <div>
                        <span className="side-label">
                          ✳ SIDE QUEST / SPECIAL EXPERIENCE
                        </span>

                        <h4>{day.sideQuest.title}</h4>

                        <p>{day.sideQuest.subtitle}</p>
                      </div>

                      <span className="side-symbol">✳</span>
                    </div>

                    <p className="side-description">
                      {day.sideQuest.description}
                    </p>

                    <div className="side-gallery">
                      {day.sideQuest.images.map((image) => (
                        <div
                          className="side-image"
                          key={image.src}
                        >
                          <img
                            src={image.src}
                            alt={image.label}
                          />
                          <span>{image.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>



<section className="achievement-section section-wrap" id="achievement">

  <div className="achievement-heading">
    <div>
      <p className="eyebrow">03 / Achievement</p>
      <h2>My <span>Achievement.</span></h2>
      <p className="achievement-description">
        Every achievement represents dedication, learning, and the
        continuous effort to grow both personally and professionally.
      </p>
    </div>

    <span className="achievement-count">01 — CERTIFICATE</span>
  </div>

  <div className="achievement-content">

    <div className="achievement-image-wrapper">
      <img
        src="/images/certificate.jpg"
        alt="My achievement certificate"
        className="achievement-certificate"
      />
    </div>

    <div className="achievement-info">
      <span className="achievement-label">RECOGNITION / 001</span>

      <h3>Certificate of Completion</h3>

      <p>
        A milestone that reflects my commitment to learning,
        developing new skills, and pursuing continuous improvement.
      </p>

      <div className="achievement-divider"></div>
    </div>

  </div>

</section>

    </main>
  );
}
