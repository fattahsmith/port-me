import { profile, emailHref, socialHref } from "@/data/profile";
import { ContactLivingSection } from "@/components/sections/contact/ContactLivingSection";

export function Contact() {
  const mail = emailHref(profile.email);
  const whatsapp = socialHref(profile.social.whatsapp);
  const linkedin = socialHref(profile.social.linkedin);

  return (
    <ContactLivingSection
      emailDisplay={profile.email}
      mailHref={mail}
      whatsappHref={whatsapp}
      linkedinHref={linkedin}
      githubHref={profile.github}
    />
  );
}
