import Image from "next/image";

export function HometownSection() {
  return (
    <section className="hometown" id="amherst">
      <div className="container hometown-grid">
        <div>
          <h2>Based in Amherst</h2>
          <p>
            Amherst is known as the Sandstone Center of the World. A 1915 plaque on the town square credits the citizens,
            stone cutters, and quarries that built the bandstand.
          </p>
          <p className="hometown-towns">
            CirroFlow serves businesses in Amherst, Lorain, Elyria, Oberlin, Vermilion, and the rest of Northeast Ohio.
            Meetings are available in person or by phone.
          </p>
        </div>
        <div className="hometown-photos">
          <figure className="hometown-mural">
            <Image
              src="/assets/amherst/veterans-mural.jpg"
              alt="Mural of the Iwo Jima flag raising on a brick wall in downtown Amherst, with a real American flag flying from the painted pole"
              fill
              sizes="(max-width: 900px) 60vw, 380px"
              style={{ objectPosition: "15% 50%" }}
            />
          </figure>
          <figure>
            <Image
              src="/assets/amherst/main-street.jpg"
              alt="Brick storefronts along Main Street in Amherst, Ohio"
              fill
              sizes="(max-width: 900px) 40vw, 260px"
              style={{ objectPosition: "52% 50%" }}
            />
          </figure>
          <figure>
            <Image
              src="/assets/amherst/bandstand-plaque.jpg"
              alt="Sandstone plaque on the Amherst town square reading: This building dedicated to Amherst through the generous spirit and labor of the citizens, stone cutters, cut stone companies and quarries, 1915"
              fill
              sizes="(max-width: 900px) 40vw, 260px"
            />
          </figure>
          <p className="hometown-caption">Iwo Jima mural by Mike Sekletar, Park Avenue</p>
        </div>
      </div>
    </section>
  );
}
