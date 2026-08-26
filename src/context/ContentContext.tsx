import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { asset, galleryImages as defaultGallery, bannerImages as defaultBanners, heroImages as defaultHero, type GalleryImage } from '../data/images'
import { team as defaultTeam, services as defaultServices, pricingTiers as defaultPricing, testimonials as defaultTestimonials, colorPresets } from '../data/content'
import { defaultSiteSettings, type SiteSettings } from '../data/siteSettings'

const STORAGE_KEY = 'beeforreal:content:v1'

export type TeamMember = (typeof defaultTeam)[number]
export type ServiceItem = (typeof defaultServices)[number]
export type PricingTier = (typeof defaultPricing)[number]
export type Testimonial = (typeof defaultTestimonials)[number]

export interface Booking {
  id: string
  createdAt: string
  serviceType: string
  date: string
  time: string
  package: string
  photographer: string
  location: string
  extras: string[]
  name: string
  email: string
  phone: string
  notes: string
  status: 'pending' | 'confirmed' | 'cancelled'
}

interface ContentState {
  gallery: GalleryImage[]
  banners: Record<string, string>
  hero: string[]
  team: TeamMember[]
  services: ServiceItem[]
  pricing: PricingTier[]
  testimonials: Testimonial[]
  bookings: Booking[]
  theme: { primary: string; secondary: string }
  siteSettings: SiteSettings
}

const defaults: ContentState = {
  gallery: defaultGallery,
  banners: defaultBanners,
  hero: defaultHero,
  team: defaultTeam,
  services: defaultServices,
  pricing: defaultPricing,
  testimonials: defaultTestimonials,
  bookings: [],
  theme: { primary: colorPresets[0].primary, secondary: colorPresets[0].secondary },
  siteSettings: defaultSiteSettings,
}

function load(): ContentState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaults
    const parsed = JSON.parse(raw)
    const normalizePath = (image: string) => {
      const normalized = image.replace(/^public[\\/]images[\\/]/, '/images/').replace(/\\/g, '/')
      return normalized.startsWith('/images/') ? asset(normalized) : normalized
    }
    const hero = parsed.hero?.map((image: string) => normalizePath(image))
    const banners = Object.fromEntries(
      Object.entries({ ...defaultBanners, ...parsed.banners }).map(([key, image]) => [
        key,
        normalizePath(String(image)).replace('/images/services/family.jpg', '/images/services/family.JPG').includes('picsum.photos')
          ? defaultBanners[key]
          : normalizePath(String(image)).replace('/images/services/family.jpg', '/images/services/family.JPG'),
      ]),
    )
    const siteSettings = { ...defaults.siteSettings, ...parsed.siteSettings }
    if (siteSettings.contactPhone === '+27 72 555 0194') siteSettings.contactPhone = defaults.siteSettings.contactPhone
    if (siteSettings.contactEmail === 'hello@beeforreal.studio') siteSettings.contactEmail = defaults.siteSettings.contactEmail
    if (siteSettings.contactAddress === '14 Oak Avenue, Benoni, Gauteng') siteSettings.contactAddress = defaults.siteSettings.contactAddress
    if (siteSettings.contactHours === 'Mon–Fri · 09:00–17:00') siteSettings.contactHours = defaults.siteSettings.contactHours
    if (siteSettings.contactMapUrl === 'https://maps.google.com/?q=Benoni+Gauteng' || siteSettings.contactMapUrl === 'https://maps.google.com/?q=119+Honda+Centre+Building+Harare+Zimbabwe') siteSettings.contactMapUrl = defaults.siteSettings.contactMapUrl
    if (siteSettings.contactWhatsappUrl === 'https://wa.me/27725550194') siteSettings.contactWhatsappUrl = defaults.siteSettings.contactWhatsappUrl
    if (siteSettings.footerLocation === 'Benoni, Gauteng · South Africa') siteSettings.footerLocation = defaults.siteSettings.footerLocation
    if (siteSettings.aboutImage === 'https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=900&q=85') siteSettings.aboutImage = defaults.siteSettings.aboutImage
    const services = parsed.services?.some((service: ServiceItem) => service.name === 'Wedding Photography')
      ? defaultServices
      : parsed.services
    const team = parsed.team?.map((member: TeamMember, index: number) =>
      member.photo.includes('picsum.photos') ? { ...member, photo: defaultTeam[index % defaultTeam.length].photo } : member,
    )
    return { ...defaults, ...parsed, siteSettings, ...(hero ? { hero } : {}), banners, ...(services ? { services } : {}), ...(team ? { team } : {}) }
  } catch {
    return defaults
  }
}

interface ContentContextValue extends ContentState {
  setGallery: (v: GalleryImage[]) => void
  setBanners: (v: Record<string, string>) => void
  setHero: (v: string[]) => void
  setTeam: (v: TeamMember[]) => void
  setServices: (v: ServiceItem[]) => void
  setPricing: (v: PricingTier[]) => void
  setTestimonials: (v: Testimonial[]) => void
  addBooking: (b: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking
  updateBookingStatus: (id: string, status: Booking['status']) => void
  deleteBooking: (id: string) => void
  setTheme: (theme: { primary: string; secondary: string }) => void
  setSiteSettings: (settings: SiteSettings) => void
  resetToDefaults: () => void
  exportJSON: () => string
  importJSON: (json: string) => boolean
}

const ContentContext = createContext<ContentContextValue | null>(null)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ContentState>(load)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // storage unavailable (e.g. private browsing quota) — fail silently
    }
  }, [state])

  useEffect(() => {
    document.documentElement.style.setProperty('--color-primary', state.theme.primary)
    document.documentElement.style.setProperty('--color-secondary', state.theme.secondary)
  }, [state.theme])

  const value: ContentContextValue = {
    ...state,
    setGallery: (gallery) => setState((s) => ({ ...s, gallery })),
    setBanners: (banners) => setState((s) => ({ ...s, banners })),
    setHero: (hero) => setState((s) => ({ ...s, hero })),
    setTeam: (team) => setState((s) => ({ ...s, team })),
    setServices: (services) => setState((s) => ({ ...s, services })),
    setPricing: (pricing) => setState((s) => ({ ...s, pricing })),
    setTestimonials: (testimonials) => setState((s) => ({ ...s, testimonials })),
    addBooking: (b) => {
      const booking: Booking = {
        ...b,
        id: `bk-${Date.now().toString(36)}`,
        createdAt: new Date().toISOString(),
        status: 'pending',
      }
      setState((s) => ({ ...s, bookings: [booking, ...s.bookings] }))
      return booking
    },
    updateBookingStatus: (id, status) =>
      setState((s) => ({ ...s, bookings: s.bookings.map((b) => (b.id === id ? { ...b, status } : b)) })),
    deleteBooking: (id) => setState((s) => ({ ...s, bookings: s.bookings.filter((b) => b.id !== id) })),
    setTheme: (theme) => setState((s) => ({ ...s, theme })),
    setSiteSettings: (siteSettings) => setState((s) => ({ ...s, siteSettings })),
    resetToDefaults: () => setState(defaults),
    exportJSON: () => JSON.stringify(state, null, 2),
    importJSON: (json) => {
      try {
        const parsed = JSON.parse(json)
        setState({ ...defaults, ...parsed })
        return true
      } catch {
        return false
      }
    },
  }

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const ctx = useContext(ContentContext)
  if (!ctx) throw new Error('useContent must be used within ContentProvider')
  return ctx
}
