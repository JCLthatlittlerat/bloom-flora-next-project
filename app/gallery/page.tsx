import Card from "../../components/Card";
import Services from "../../components/Services";
import { data } from "../../store/data";
export default function page() {
  return (
    <section className="gallery-section mx-10">
      <h1 className="uppercase text-4xl font-semibold  my-4">gallery</h1>
      <article className="md:flex my-15 sm:block">
        <p className="uppercase text-gray-600 font-semibold text-lg mb-4">
          seasonal arrangements
        </p>
        <div className="gallery-container grid lg:grid-cols-3 gap-4 ml-4 md:grid-cols-2 sm:grid-cols-1">
          {data.cards.map((card, index) => (
            <Card
              key={index}
              name={card.name}
              price={card.price}
              image={card.image}
            />
          ))}
        </div>
      </article>
      <article className="md:flex my-15 sm:block">
        <p className="uppercase text-gray-600 font-semibold text-lg mb-4">
          services
        </p>
        <div className="services-container">
          {data.services.map((service, index) => (
            <Services
              key={index}
              title={service.title}
              description={service.description}
              image={service.image}
            />
          ))}
        </div>
      </article>
      <article className="work-with-us text-center flex flex-col gap-4">
        <h1 className="uppercase font-semibold text-gray-600">work with us</h1>
        <p className="text-2xl md:text-5xl font-bold mt-2 max-w-[20ch] mx-auto">
          Discover how we can add a touch of natural beauty to your next
          event.{" "}
        </p>
        <button className=" capitalize w-28 mx-auto m-4 py-1 px-2 rounded bg-(--accent-5) ">
          about us
        </button>
      </article>
    </section>
  );
}
