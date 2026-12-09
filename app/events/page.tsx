import PageHero from "@/components/PageHero";

// Photos are shown in this (shuffled) order. To add one, put it in
// public/images/events/ and add a line anywhere in this list.
const photos = [
  { src: "/images/events/event-04.jpg", alt: "A volunteer checks a woman's blood pressure", position: "object-center" },
  { src: "/images/events/event-02.jpg", alt: "A volunteer helps a community member during a health check", position: "object-center" },
  { src: "/images/events/event-07.jpg", alt: "Volunteers screening community members at a community center", position: "object-center" },
  { src: "/images/events/event-22.jpg", alt: "Families visiting booths at an outdoor community event", position: "object-center" },
  { src: "/images/events/event-26.jpg", alt: "Volunteers at screening tables in a community room", position: "object-center" },
  { src: "/images/equitycarephotoes/IMG_1077.jpeg", alt: "Free health screenings at The HUB Resource Center", position: "object-bottom" },
  { src: "/images/events/event-01.jpg", alt: "Volunteers running health screenings at tables in a community room", position: "object-center" },
  { src: "/images/events/event-19.jpg", alt: "EquityCare health education handouts, including stroke warning signs", position: "object-center" },
  { src: "/images/events/event-23.jpg", alt: "Volunteers sitting with older adults at a screening table", position: "object-center" },
  { src: "/images/events/event-24.jpg", alt: "Volunteers screening community members at an indoor table", position: "object-center" },
  { src: "/images/events/event-08.jpg", alt: "A volunteer sits with an older woman at a screening table", position: "object-center" },
  { src: "/images/equitycarephotoes/IMG_6603.jpeg", alt: "A volunteer checks a community member's blood pressure", position: "object-center" },
  { src: "/images/events/event-17.jpg", alt: "The EquityCare team at a table in the park", position: "object-center" },
  { src: "/images/equitycarephotoes/IMG_6601.jpeg", alt: "EquityCare's first mobile health clinic", position: "object-center" },
  { src: "/images/events/event-05.jpg", alt: "A volunteer takes a woman's blood pressure reading", position: "object-center" },
  { src: "/images/equitycarephotoes/IMG_0951.jpeg", alt: "EquityCare with the Magnolia School District community", position: "object-bottom" },
  { src: "/images/events/event-21.jpg", alt: "Volunteers under the canopy at an EquityCare booth", position: "object-center" },
  { src: "/images/events/event-10.jpg", alt: "Volunteers screening visitors at a park table", position: "object-center" },
  { src: "/images/events/event-11.jpg", alt: "Community members waiting for screenings indoors", position: "object-center" },
  { src: "/images/events/event-18.jpg", alt: "Community members seated at an outdoor screening", position: "object-center" },
  { src: "/images/events/event-14.jpg", alt: "Health screenings underway in a community room", position: "object-center" },
  { src: "/images/events/event-09.jpg", alt: "The EquityCare team behind their table in the park", position: "object-center" },
  { src: "/images/events/event-13.jpg", alt: "A visitor fills out a form at an outdoor EquityCare table", position: "object-center" },
  { src: "/images/events/event-20.jpg", alt: "An EquityCare canopy booth in the park", position: "object-center" },
  { src: "/images/events/event-15.jpg", alt: "The EquityCare team behind their outdoor table", position: "object-center" },
  { src: "/images/events/event-27.jpg", alt: "A volunteer checks an older woman's blood pressure", position: "object-center" },
  { src: "/images/equitycarephotoes/IMG_0788.jpeg", alt: "EquityCare's mobile health clinic at John Marshall Park", position: "object-center" },
  { src: "/images/events/event-16.jpg", alt: "Outdoor screening tables set up for a community event", position: "object-center" },
  { src: "/images/events/event-25.jpg", alt: "The EquityCare table at the entrance of a community building", position: "object-center" },
  { src: "/images/events/event-12.jpg", alt: "Volunteers checking blood pressure in a community room", position: "object-center" },
  { src: "/images/events/event-06.jpg", alt: "EquityCare volunteers standing beside their table at an indoor venue", position: "object-center" },
  { src: "/images/events/event-03.jpg", alt: "Two volunteers at the EquityCare table in front of an orange wall", position: "object-center" },
];

export default function EventsPage() {
  return (
    <main className="bg-cream">
      <PageHero
        title="Events"
        subtitle="Here are a few pictures of EquityCare in action:"
      />

      <div className="mx-auto max-w-6xl px-6 pt-6 pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((photo) => (
            <img
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className={`w-full h-80 object-cover rounded-2xl shadow-md ${photo.position}`}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
