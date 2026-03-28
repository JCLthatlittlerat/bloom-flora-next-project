import React from "react";
import Image from "next/image";

function Card({
  name,
  price,
  image,
}: {
  name: string;
  price: string;
  image: string;
}) {
  return (
    <article className="rounded-lg bg-white shadow-md p-6 relative overflow-hidden ">
      <div className=" flex gap-3 mx-4">
        <h2 className="text-xl font-semibold mb-2 uppercase">{name}</h2>
        <h2 className="text-md text-gray-600 mb-4">{price}</h2>
      </div>
      <div className="w-full relative">
        <Image
          src={image}
          alt="Card image"
          width={500}
          height={500}
          style={{
            maxHeight: "350px",
            objectFit: "cover",
            borderRadius: "20px",
            marginInline: "auto",
          }}
        />
      </div>
    </article>
  );
}

export default Card;
