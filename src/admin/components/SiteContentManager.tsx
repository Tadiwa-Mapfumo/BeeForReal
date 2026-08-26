import { useContent } from '../../context/ContentContext'
import type { SiteSettings } from '../../data/siteSettings'

type Field = { key: keyof SiteSettings; label: string; multiline?: boolean }

const groups: { title: string; fields: Field[] }[] = [
  {
    title: 'Brand & hero',
    fields: [
      { key: 'brandName', label: 'Brand name' },
      { key: 'heroEyebrow', label: 'Hero eyebrow' },
      { key: 'heroTitle', label: 'Hero title' },
      { key: 'heroAccent', label: 'Hero accent' },
      { key: 'heroDescription', label: 'Hero description', multiline: true },
      { key: 'heroPrimaryCta', label: 'Primary button' },
      { key: 'heroSecondaryCta', label: 'Secondary button' },
      { key: 'aboutImage', label: 'About image URL' },
    ],
  },
  {
    title: 'Section headings',
    fields: [
      { key: 'aboutEyebrow', label: 'About eyebrow' },
      { key: 'aboutTitle', label: 'About title' },
      { key: 'aboutBody', label: 'About story', multiline: true },
      { key: 'teamEyebrow', label: 'Team eyebrow' },
      { key: 'teamTitle', label: 'Team title' },
      { key: 'galleryEyebrow', label: 'Gallery eyebrow' },
      { key: 'galleryTitle', label: 'Gallery title' },
      { key: 'servicesEyebrow', label: 'Services eyebrow' },
      { key: 'servicesTitle', label: 'Services title' },
      { key: 'pricingEyebrow', label: 'Pricing eyebrow' },
      { key: 'pricingTitle', label: 'Pricing title' },
      { key: 'testimonialsEyebrow', label: 'Testimonials eyebrow' },
      { key: 'testimonialsTitle', label: 'Testimonials title' },
    ],
  },
  {
    title: 'Contact & footer',
    fields: [
      { key: 'contactEyebrow', label: 'Contact eyebrow' },
      { key: 'contactTitle', label: 'Contact title' },
      { key: 'contactAddress', label: 'Address' },
      { key: 'contactHours', label: 'Opening hours' },
      { key: 'contactPhone', label: 'Phone' },
      { key: 'contactEmail', label: 'Email' },
      { key: 'contactMapUrl', label: 'Map URL' },
      { key: 'contactWhatsappUrl', label: 'WhatsApp URL' },
      { key: 'facebookUrl', label: 'Facebook URL' },
      { key: 'instagramUrl', label: 'Instagram URL' },
      { key: 'profileDate', label: 'Profile date' },
      { key: 'category', label: 'Business category' },
      { key: 'footerDescription', label: 'Footer description', multiline: true },
      { key: 'footerLocation', label: 'Footer location' },
      { key: 'footerCopyright', label: 'Copyright text' },
    ],
  },
]

export default function SiteContentManager() {
  const { siteSettings, setSiteSettings } = useContent()

  const update = (key: keyof SiteSettings, value: string) => {
    setSiteSettings({ ...siteSettings, [key]: value })
  }

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h2 className="font-display text-xl text-paper">Page content</h2>
        <p className="mt-2 font-body text-sm text-paper/50">Edit the words, links, and featured image used throughout the public website.</p>
      </div>
      {groups.map((group) => (
        <section key={group.title} className="rounded-xl border border-white/10 bg-graphite p-5">
          <h3 className="mb-5 font-body text-sm font-medium text-paper">{group.title}</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {group.fields.map((field) => (
              <label key={field.key} className={field.multiline ? 'sm:col-span-2' : ''}>
                <span className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-paper/50">{field.label}</span>
                {field.multiline ? (
                  <textarea
                    value={siteSettings[field.key]}
                    onChange={(event) => update(field.key, event.target.value)}
                    rows={4}
                    className="w-full rounded-lg border border-white/15 bg-transparent px-3 py-2 font-body text-sm text-paper focus-ring"
                  />
                ) : (
                  <input
                    value={siteSettings[field.key]}
                    onChange={(event) => update(field.key, event.target.value)}
                    className="w-full rounded-lg border border-white/15 bg-transparent px-3 py-2 font-body text-sm text-paper focus-ring"
                  />
                )}
              </label>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
