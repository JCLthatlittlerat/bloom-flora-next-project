import Image from "next/image";
import "./customStylings.css";

export default function Home() {
  return (
    <div>
      <main className=" min-h-screen">
        <section id="hero-section" className=" ">
          <div className="relative m-auto w-full min-h-36 ">
            <Image
              src="/logo-image.png"
              alt="logo image"
              // width={`${100 * 2.5}`}
              // height={100}
              fill
              style={{ padding: "1rem 3rem" }}
            />
          </div>
          <div
            id="hero-image"
            className=" hero-image-container relative max-w-full rounded-3xl my-4 mx-8"
          >
            <Image
              src={"/hero-image.png"}
              alt={"floral best flower"}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw "
              style={{
                objectFit: "cover",
                borderRadius: "1.5rem",
                objectPosition: "top",
                // minHeight: "570px",
              }}
            />
            <div className="discount-tag absolute bottom-2 left-2 bg-amber-400 w-54 h-54 rounded-full flex flex-col justify-center text-center text-2xl font-semibold">
              <span className="uppercase text-lg">new</span> 10% Off Your <br />{" "}
              First Order <br />{" "}
              <span className="uppercase text-lg font-medium">special</span>
            </div>
          </div>
        </section>
        <section className="main-content">
          <div className=" flex flex-col text-center p-8">
            <h2 className="uppercase font-semibold text-gray-600">
              who we are
            </h2>
            <p className="text-2xl md:text-3xl font-bold mt-2 who-we-are-paragraph">{`We're Our Blooms® and we're here to help you find your floral story`}</p>
            <button className=" capitalize w-28 mx-auto m-4 py-1 px-2 rounded bg-amber-400 ">
              about us
            </button>
          </div>
          <div className="scroller-div flex max-w-6xl overflow-x-auto m-auto gap-4 py-4 h-80 ">
            <Image
              src={"/bharath-kumar-q3cEHSpaPfI-unsplash.jpg"}
              width={300}
              height={300}
              alt="floral images"
              style={{
                objectFit: "cover",
                flexShrink: "0",
                borderRadius: "15px",
              }}
            />
            <Image
              src={"/nikola-tomasic-WPqbJdqfBI8-unsplash.jpg"}
              width={300}
              height={300}
              alt="floral images"
              style={{
                objectFit: "cover",
                flexShrink: "0",
                borderRadius: "15px",
              }}
            />
            <Image
              src={"/shche_-team-xPgoCvyXJv4-unsplash.jpg"}
              width={300}
              height={300}
              alt="floral images"
              style={{
                objectFit: "cover",
                flexShrink: "0",
                borderRadius: "15px",
              }}
            />
            <Image
              src={"/haydn-golden-LfT2t-E08kw-unsplash.jpg"}
              width={300}
              height={300}
              alt="floral images"
              style={{
                objectFit: "cover",
                flexShrink: "0",
                borderRadius: "15px",
              }}
            />
            <Image
              src={"/hayley-maxwell-BN0tsi5c52w-unsplash.jpg"}
              width={300}
              height={300}
              alt="floral images"
              style={{
                objectFit: "cover",
                flexShrink: "0",
                borderRadius: "15px",
              }}
            />
            <Image
              src={"/mary-skrynnikova-4_kS3sh-qNs-unsplash.jpg"}
              width={300}
              height={300}
              alt="floral images"
              style={{
                objectFit: "cover",
                flexShrink: "0",
                borderRadius: "15px",
              }}
            />
          </div>
          <div className="how-to-section w-full text-center">
            <div className="heading border-b-2 border-b-gray-500 text-center p-6 mx-12">
              <h1 className="uppercase font-bold text-gray-900 text-4xl mb-6">
                what we do
              </h1>
              <p>We bring a touch of that simple magic into your world.</p>
            </div>
            <article className="border-b-2 border-b-gray-500 text-center p-6 mx-12">
              <h4 className="text-4xl font-bold">1</h4>
              <div className="w-40 h-40 relative mx-auto m-6">
                <Image
                  src={"/mary-skrynnikova-4_kS3sh-qNs-unsplash.jpg"}
                  alt="instruction image"
                  fill
                  style={{
                    objectFit: "cover",
                    borderRadius: "20px",
                  }}
                />
              </div>
              <h1 className="uppercase font-bold text-gray-900 text-4xl mb-6">
                floral installations
              </h1>
              <p>Living art for homes, businesses, and events.</p>
            </article>
            <article className="border-b-2 border-b-gray-500 text-center p-6 mx-12">
              <h1 className="text-4xl font-bold">2</h1>
              <div className="w-40 h-40 relative mx-auto m-6">
                <Image
                  src={"/joanna-kosinska-21yL9xcp5H4-unsplash.jpg"}
                  alt="instruction image"
                  fill
                  style={{
                    objectFit: "cover",
                    borderRadius: "20px",
                  }}
                />
              </div>
              <h1 className="uppercase font-bold text-gray-900 text-4xl mb-6">
                native plants arrangements
              </h1>
              <p>
                Whether it’s a private retreat or a public space, we craft
                floral experiences that bloom beyond expectations.
              </p>
            </article>
            <article className="border-b-2 border-b-gray-500 text-center p-6 mx-12">
              <h1 className="text-4xl font-bold">3</h1>
              <div className="w-40 h-40 relative mx-auto m-6">
                <Image
                  src={"/micheile-henderson-lXMUvjOtHb4-unsplash.jpg"}
                  alt="instruction image"
                  fill
                  style={{
                    objectFit: "cover",
                    borderRadius: "20px",
                  }}
                />
              </div>
              <h1 className="uppercase font-bold text-gray-900 text-4xl mb-6">
                custom floral concepts
              </h1>
              <p>
                Your vision, our blooms. We build arrangements that are both
                personal and exquisitely simple. Whether it’s a private retreat
                or a public space, we craft floral experiences that bloom beyond
                expectations.
              </p>
            </article>
          </div>
          <div className="work-with-us text-center">
            <Image
              src={"/floral-blue-Image.png"}
              alt="image of flower"
              width={1200}
              height={750}
              style={{
                borderRadius: "30px",
                marginInline: "auto",
                marginTop: "50px",
                maxHeight: "750px",
                objectFit: "cover",
                marginBottom: "40px",
              }}
            />
            <h1 className="uppercase font-semibold text-gray-600">
              work with us
            </h1>
            <h1 className="text-2xl md:text-3xl font-bold mt-2 who-we-are-paragraph-2">
              Discover how we can add a touch of natural beauty to your next
              event.
            </h1>
            <button className=" capitalize w-28 mx-auto m-4 py-1 px-2 rounded bg-amber-400 ">
              about us
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
