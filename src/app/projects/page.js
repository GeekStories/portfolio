function WebsiteCard({ title, link, description }) {
  return (
    <div className="text-neutral-900 w-1/4 flex flex-col gap-2 p-2 ">
      <h1 className="font-bold text-3xl underline">
        <a href={link} target="_blank">
          {title}
        </a>
      </h1>
      <p className="text-neutral-900 font-mono p-1">{description}</p>
    </div>
  );
}

export default function Page() {
  return (
    <div>
      <h1 className="w-1/2 mx-auto text-left border-b-2 font-light text-4xl pb-2 pl-4">
        My Games
      </h1>
      <div className="w-11/12 flex justify-center mx-auto gap-5 mt-16">
        <a
          href="https://geekstories.itch.io/playlemons"
          target="_blank"
          className="w-72"
        >
          <img
            src="images/project_lemons_logo.png"
            alt="Project Lemons Logo"
            className="overflow-hidden rounded-lg border-2 w-full"
          />
        </a>
        <a
          href="https://geekstories.itch.io/espresso-self"
          target="_blank"
          className="w-90"
        >
          <img
            src="images/tidecharter_logo.png"
            alt="Espresso Self Logo"
            className="overflow-hidden rounded-lg border-2"
          />
        </a>
        <a
          href="https://geekstories.itch.io/espresso-self"
          target="_blank"
          className="w-127"
        >
          <img
            src="images/expresso_self_logo.png"
            alt="Espresso Self Logo"
            className="overflow-hidden rounded-lg border-2"
          />
        </a>
      </div>
    </div>
  );
}
