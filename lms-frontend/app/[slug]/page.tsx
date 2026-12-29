import { notFound } from "next/navigation"

const pages: Record<string, { title: string; intro: string; sections: { title: string; body: string }[] }> = {
  about: {
    title: "About ELearning",
    intro: "ELearning brings online courses together in one place, so learners can discover subjects and continue studying at their own pace.",
    sections: [
      { title: "Learn at your pace", body: "Explore the course catalog, choose a topic that fits your goals, and return to your learning when it suits you." },
      { title: "Your learning account", body: "Create an account to manage your profile and access courses associated with your account." },
    ],
  },
  policy: {
    title: "Privacy and account information",
    intro: "ELearning uses account information to support registration, sign-in, and access to learning features.",
    sections: [
      { title: "Your account", body: "Keep your sign-in details private. For questions about your account or its information, contact the platform administrator." },
      { title: "Course activity", body: "Course and profile information is used to provide the learning features available in this application." },
    ],
  },
  faq: {
    title: "Frequently asked questions",
    intro: "Quick answers for getting started with ELearning.",
    sections: [
      { title: "How do I get started?", body: "Create an account from the sign-in dialog, then follow the account activation steps sent to your email." },
      { title: "Where can I find courses?", body: "Open Courses in the header to browse the available catalog." },
      { title: "Why can’t I access course content?", body: "Sign in with the account that has access to the course. If access still fails, contact the platform administrator." },
    ],
  },
}

export default function InformationPage({ params }: { params: { slug: string } }) {
  const page = pages[params.slug]
  if (!page) notFound()

  return (
    <main className="mx-auto min-h-screen w-[92%] max-w-4xl py-12">
      <h1 className="font-Josefin text-4xl font-semibold text-black dark:text-white">{page.title}</h1>
      <p className="mt-4 max-w-3xl leading-7 text-black/75 dark:text-white/75">{page.intro}</p>
      <div className="mt-10 space-y-8">
        {page.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold text-black dark:text-white">{section.title}</h2>
            <p className="mt-2 max-w-3xl leading-7 text-black/75 dark:text-white/75">{section.body}</p>
          </section>
        ))}
      </div>
    </main>
  )
}
