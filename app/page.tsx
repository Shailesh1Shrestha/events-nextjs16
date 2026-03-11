import EventCard from "@/components/EventCard";
import ExploreBtn from "@/components/ExploreBtn";
import { events } from "@/lib/constants";

const page = () => {
  return (
    <section>
      <h1 className="text-center">
        The Hub For Every Dev <br />
        Event You Can't Missed.
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferences, All in One Place.{" "}
      </p>
      <ExploreBtn />

      <div className="space-y-7 mt-8">
        <h3>Featured Events</h3>

        <ul className="events">
          {events.map((event) => (
            <EventCard key={event.title} {...event} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
