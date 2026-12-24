import { Button } from "@/components/ui/button"

const CAREERS_EMAIL = "hello@novu.co"

function CareersContact() {
  return (
    <section
      className="scroll-mt-16 px-5 pb-50 md:scroll-mt-28 md:px-8"
      id="contact"
    >
      <div className="mx-auto max-w-192 text-center">
        <h2 className="text-[2.5rem] leading-dense font-medium tracking-tighter text-white md:text-[3.25rem]">
          Want to work with us?
        </h2>
        <div className="mt-5 space-y-2.5 text-lg leading-normal tracking-tighter text-gray-8">
          <p>
            We&apos;re not hiring at the moment, but we&apos;re always
            interested in meeting people who care about open-source developer
            tools, product communication, and building useful infrastructure.
          </p>
          <p>Send us an email and tell us a bit about yourself.</p>
        </div>
        <Button className="mt-9" asChild>
          <a href={`mailto:${CAREERS_EMAIL}`}>{CAREERS_EMAIL}</a>
        </Button>
      </div>
    </section>
  )
}

export default CareersContact
