import Form from "@/components/Form";
import Image from "next/image";

export default function page() {
  return (
    <section className="mx-10 ">
      <h1 className="uppercase text-4xl font-semibold  my-4">contact us</h1>
      <section className="md:flex my-15 sm:block">
        <p className="uppercase text-gray-600 font-semibold text-lg mb-4 ">
          be a family
        </p>
        <article className=" mx-auto sm:block md:grid md:grid-cols-3 gap-4 items-center ml-10">
          <div className="relative mb-10 h-100 col-span-3 shadow-lg rounded-[30px]">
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
          <div className="sm: md:col-span-2">
            <Form />
          </div>
          <Image
            src={"/rebecca-_C9XM02Y5ZE-unsplash.jpg"}
            alt="floral offer"
            width={350}
            height={300}
            className="hidden md:col-span-1 object-cover object-center md:block shadow-lg "
            style={{
              maxHeight: "300px",
              borderRadius: "30px",
            }}
          />
        </article>
      </section>
    </section>
  );
}
