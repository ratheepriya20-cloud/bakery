import "./Team.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

const bakers = [
  {
    name: "Emma Wilson",
    role: "Head Baker",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=500",
  },
  {
    name: "David Smith",
    role: "Pastry Chef",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=500",
  },
  {
    name: "James Carter",
    role: "Cake Designer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=500",
  },
  {
    name: "Sophia Lee",
    role: "Sweet Specialist",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=500",
  },
  {
    name: "Olivia Brown",
    role: "Cupcake Expert",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=500",
  },
  {
    name: "Michael Scott",
    role: "Bread Maker",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?q=80&w=500",
  },
  {
    name: "Daniel White",
    role: "Donut Specialist",
    image:
      "https://images.unsplash.com/photo-1504257432389-52343af06ae3?q=80&w=500",
  },
  {
    name: "Sophie Martin",
    role: "Dessert Chef",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=500",
  },
];

function Team() {
  return (
    <section className="team-section">

      <h2>Meet Our Bakers</h2>

      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        spaceBetween={30}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 4,
          },
        }}
      >
        {bakers.map((baker, index) => (
          <SwiperSlide key={index}>
            <div className="team-card">

              <img src={baker.image} alt={baker.name} />

              <div className="team-content">
                <h3>{baker.name}</h3>
                <p>{baker.role}</p>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}

export default Team;