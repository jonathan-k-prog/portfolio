const skills = [
  {
    title: "Developpement logiciel",
    description:
      "Conception, structure de code, logique metier et applications maintenables.",
  },
  {
    title: "Developpement web",
    description:
      "Interfaces modernes, applications web, integrations API et experiences responsives.",
  },
  {
    title: "Mobile",
    description:
      "Bases solides pour creer des applications mobiles Android avec une approche produit.",
  },
  {
    title: "Reseau & admin sys",
    description:
      "Compréhension des environnements systeme, reseau, deploiement et exploitation.",
  },
];

const technologyGroups = [
  {
    title: "Frontend",
    items: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Angular",
      "Vue",
      "Nuxt",
    ],
  },
  {
    title: "Backend / logiciel",
    items: ["Java", "C#", "Node.js", "API REST"],
  },
  {
    title: "Mobile",
    items: ["Android", "Kotlin"],
  },
  {
    title: "Bases de donnees",
    items: ["SQL", "MySQL", "PostgreSQL", "MSSQL"],
  },
  {
    title: "Outils / DevOps / Systeme",
    items: [
      "Git",
      "GitHub",
      "GitLab",
      "Docker",
      "Linux",
      "Windows Server",
      "JetBrains",
      "Azure",
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8f4] text-zinc-950">
      <header className="border-b border-zinc-200 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <a className="text-sm font-semibold uppercase tracking-[0.14em]" href="#">
            Portfolio
          </a>
          <div className="hidden items-center gap-6 text-sm text-zinc-600 sm:flex">
            <a className="transition hover:text-zinc-950" href="#technologies">
              Technologies
            </a>
            <a className="transition hover:text-zinc-950" href="#projets">
              Projets
            </a>
            <a className="transition hover:text-zinc-950" href="#contact">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.25fr_0.75fr] md:py-24">
        <div className="flex flex-col justify-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-green-700">
            Concepteur logiciel
          </p>
          <h1 className="max-w-3xl text-5xl font-bold leading-tight text-zinc-950 sm:text-6xl">
            Je transforme des besoins en applications utilisables.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-700">
            Concepteur logiciel avec 1 an d&apos;experience chez Flowlysis et
            un bachelier en developpement d&apos;application a l&apos;HELMo Liege.
            Je construis des solutions en developpement logiciel, web, mobile,
            reseau et administration systeme.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex h-12 items-center justify-center rounded-md bg-zinc-950 px-5 text-sm font-semibold text-white transition hover:bg-zinc-800"
              href="#projets"
            >
              Voir mes projets
            </a>
            <a
              className="inline-flex h-12 items-center justify-center rounded-md border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-900 transition hover:border-zinc-950"
              href="#contact"
            >
              Me contacter
            </a>
          </div>
        </div>

        <aside className="border border-zinc-200 bg-white p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">
            Profil
          </p>
          <dl className="mt-6 space-y-5">
            <div>
              <dt className="text-sm text-zinc-500">Formation</dt>
              <dd className="mt-1 font-semibold">
                Bachelier en developpement d&apos;application
              </dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Experience</dt>
              <dd className="mt-1 font-semibold">
                1 an chez Flowlysis
              </dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Specialites</dt>
              <dd className="mt-1 font-semibold">
                Logiciel, web, mobile, reseau, systeme
              </dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Projet actuel</dt>
              <dd className="mt-1 font-semibold">Home App</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="border-y border-zinc-200 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 py-12 md:grid-cols-4">
          {skills.map((skill) => (
            <article
              className="border border-zinc-200 p-5 transition hover:border-green-700"
              key={skill.title}
            >
              <h2 className="text-base font-semibold">{skill.title}</h2>
              <p className="mt-3 text-sm leading-6 text-zinc-600">
                {skill.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">
              Experience
            </p>
            <h2 className="mt-3 text-3xl font-bold">Flowlysis</h2>
          </div>
          <article className="border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <h3 className="text-xl font-semibold">Concepteur logiciel</h3>
                <p className="mt-1 text-sm font-medium text-green-700">
                  1 an d&apos;experience
                </p>
              </div>
              <span className="inline-flex h-9 items-center rounded-md bg-green-50 px-3 text-sm font-semibold text-green-800">
                Experience professionnelle
              </span>
            </div>
            <p className="mt-5 leading-7 text-zinc-700">
              Cette experience m&apos;a permis de renforcer ma pratique de la
              conception logicielle dans un contexte professionnel, avec une
              attention particuliere portee a la qualite, a la structure et a la
              comprehension des besoins metier.
            </p>
          </article>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20"
        id="technologies"
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">
            Technologies
          </p>
          <h2 className="mt-3 text-3xl font-bold">Une base technique large</h2>
          <p className="mt-4 leading-7 text-zinc-700">
            Je peux intervenir sur plusieurs couches d&apos;un projet, de
            l&apos;interface a l&apos;infrastructure, avec des outils connus en
            entreprise.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {technologyGroups.map((group) => (
            <section className="border border-zinc-200 bg-white p-5" key={group.title}>
              <h3 className="text-lg font-semibold">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    className="rounded-md border border-zinc-200 bg-[#f7f8f4] px-3 py-2 text-sm font-medium text-zinc-700"
                    key={item}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="border-y border-zinc-200 bg-white">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-16 md:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">
              Formation
            </p>
            <h2 className="mt-3 text-3xl font-bold">HELMo Liege</h2>
          </div>
          <div className="border-l-4 border-green-700 pl-6">
            <h3 className="text-xl font-semibold">
              Bachelier en developpement d&apos;application
            </h3>
            <p className="mt-4 leading-7 text-zinc-700">
              Cette formation m&apos;a donne une vision polyvalente du metier :
              analyser un besoin, concevoir une solution, developper proprement
              et comprendre l&apos;environnement technique qui permet a une
              application de fonctionner.
            </p>
          </div>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-6xl px-6 py-16 md:py-20"
        id="projets"
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-700">
              Projets
            </p>
            <h2 className="mt-3 text-3xl font-bold">Travaux selectionnes</h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-zinc-600">
            Les liens seront ajoutes plus tard. La structure est deja prete pour
            presenter chaque projet avec son contexte, ses technologies et son
            resultat.
          </p>
        </div>

        <article className="mt-10 border border-zinc-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
            <div>
              <p className="text-sm font-semibold text-green-700">
                Projet principal
              </p>
              <h3 className="mt-2 text-2xl font-bold">Home App</h3>
              <p className="mt-4 max-w-2xl leading-7 text-zinc-700">
                Projet placeholder pour presenter une application personnelle ou
                professionnelle. Le lien, la description detaillee et les
                captures pourront etre remplaces quand tu seras pret.
              </p>
            </div>
            <a
              aria-disabled="true"
              className="inline-flex h-11 items-center justify-center rounded-md border border-zinc-300 px-4 text-sm font-semibold text-zinc-500"
              href="#"
            >
              Lien a venir
            </a>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Next.js", "TypeScript", "React", "Web"].map((item) => (
              <span
                className="rounded-md bg-green-50 px-3 py-2 text-sm font-medium text-green-800"
                key={item}
              >
                {item}
              </span>
            ))}
          </div>
        </article>
      </section>

      <section className="bg-zinc-950 text-white" id="contact">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-14 md:grid-cols-[1fr_1fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-green-400">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-bold">Discutons d&apos;un projet.</h2>
            <p className="mt-4 leading-7 text-zinc-300">
              Les liens sont prets a etre remplaces par tes profils GitHub,
              GitLab, LinkedIn ou ton adresse email.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a
              className="inline-flex h-12 items-center justify-center rounded-md bg-white px-5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              href="#"
            >
              GitHub
            </a>
            <a
              className="inline-flex h-12 items-center justify-center rounded-md border border-white/30 px-5 text-sm font-semibold transition hover:border-white"
              href="#"
            >
              GitLab
            </a>
            <a
              className="inline-flex h-12 items-center justify-center rounded-md border border-white/30 px-5 text-sm font-semibold transition hover:border-white"
              href="mailto:contact@example.com"
            >
              Email
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
