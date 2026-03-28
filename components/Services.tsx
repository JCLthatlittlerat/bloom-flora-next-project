import React from "react";
import Image from "next/image";
function Services({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image: string;
}) {
  return (
    <div>
      <article className="flex ml-8 py-4 px-2 gap-4 border-t-2 border-gray-400 my-6">
        <div>
          <h1 className="text-6xl uppercase font-semibold">{title}</h1>
          <p className={"text-gray-600 mt-4 text-lg max-w-[45ch]"}>
            {description}
          </p>
        </div>
        <div className="relative ">
          <Image
            src={image}
            alt="floral services"
            width={400}
            height={400}
            style={{
              maxHeight: "450px",
              objectFit: "cover",
              borderRadius: "30px",
              border: "2px solid #e5e7eb",
            }}
          />
        </div>
      </article>
    </div>
  );
}

export default Services;
