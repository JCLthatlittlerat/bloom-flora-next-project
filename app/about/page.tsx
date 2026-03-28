import Image from "next/image";
export default function page() {
  return (
    <section className="mx-10">
      <h1 className="uppercase text-4xl font-semibold  my-4">about</h1>
      <section className="md:flex my-15 sm:block">
        <p className="uppercase text-gray-600 font-semibold text-lg mb-4">
          our story
        </p>
        <div className="max-w-262.5 ml-8">
          <article className="owner-container flex gap-6  ">
            <Image
              src={"/about-page-cover-image.png"}
              alt="bloom owner image"
              width={450}
              height={500}
              style={{ objectFit: "cover", borderRadius: "30px" }}
            />
            <div>
              <h1 className="uppercase font-bold text-2xl">lily smith</h1>
              <p className="text-lg">owner</p>
            </div>
          </article>
          <article className="relative">
            <h1 className="text-2xl md:text-4xl font-semibold mt-10">
              Our Blooms was founded in honor of Lily Smith’s loving aunts,
              Teresa and Beth.
            </h1>
            <div className="some-blooms grid md:grid-cols-3  gap-4 mt-10 items-center ">
              <Image
                src={"/rebecca-_C9XM02Y5ZE-unsplash.jpg"}
                alt="some blooms image"
                width={450}
                height={450}
                style={{
                  maxHeight: "300px",
                  objectFit: "cover",
                  borderRadius: "30px",
                  marginInline: "auto",
                }}
              />
              <Image
                src={"/alina-karpenko-XEmaJaM-4nE-unsplash.jpg"}
                alt="some blooms image"
                width={450}
                height={450}
                style={{
                  maxHeight: "300px",
                  objectFit: "cover",
                  borderRadius: "30px",
                  marginInline: "auto",
                }}
              />
              <Image
                src={"/white-good-flower.png"}
                alt="some blooms image"
                width={450}
                height={450}
                style={{
                  maxHeight: "300px",
                  objectFit: "cover",
                  borderRadius: "30px",
                  marginInline: "auto",
                }}
              />
            </div>
            <div className="bloom-history max-w-150 mt-10 text-lg">
              <p>{`Lily’s journey with flowers began in the heart of Oregon, amidst the flourishing fields of her aunts' flower farm. It was there, surrounded by the abundance of nature, that she discovered her passion for floral design. From learning the names of each bloom to understanding the delicate balance of a bouquet, she absorbed the artistry of flowers like the rich Oregon soil.`}</p>
              <p>{`Bloom & Co. is the expression of that lifelong passion, a place where her love for flowers translates into beautifully curated arrangements that bring joy and elegance to your spaces.`}</p>
            </div>
            <div className="relative my-10 w-full h-100">
              <Image
                src={"/hayley-maxwell-BN0tsi5c52w-unsplash.jpg"}
                alt=""
                width={1050}
                height={400}
                className=" rounded-[30px] object-cover object-center "
                style={{
                  maxHeight: "400px",
                  position: "absolute",
                }}
              />
              <div className="rounded-[30px] w-full h-100 absolute bg-[rgba(0,0,0,0.2)]"></div>
            </div>
            <div className="bloom-history max-w-150 mt-10 text-lg">
              <p>{`From humble beginnings, Bloom&Co has grown into a beloved local destination, known for its artistic arrangements, personal service, and commitment to quality.`}</p>
              <p>{`Discover how we can add a touch of natural beauty to your next event.`}</p>
              <button className=" capitalize  mx-auto m-4 py-1 px-4 rounded bg-(--accent-5) ">
                book a consultation
              </button>
            </div>
          </article>
        </div>
      </section>
    </section>
  );
}
