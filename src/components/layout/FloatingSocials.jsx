import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa'

const socials = [
  { icon: <FaInstagram size={16} />, href: 'https://instagram.com', label: 'Instagram' },
  { icon: <FaFacebookF size={14} />, href: 'https://facebook.com', label: 'Facebook' },
  { icon: <FaTiktok size={14} />, href: 'https://tiktok.com', label: 'TikTok' },
  { icon: <FaYoutube size={16} />, href: 'https://youtube.com', label: 'YouTube' },
]

export default function FloatingSocials() {
  return (
    <div className="fixed left-5 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col gap-3">
      <div className="w-px h-8 bg-gradient-to-b from-transparent to-gold/30 mx-auto" />
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/30 hover:text-gold hover:border-gold/30 hover:bg-gold/[0.05] transition-all duration-300"
        >
          {social.icon}
        </a>
      ))}
      <div className="w-px h-8 bg-gradient-to-b from-gold/30 to-transparent mx-auto" />
    </div>
  )
}