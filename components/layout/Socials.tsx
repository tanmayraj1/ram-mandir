import { site } from '@/content/site';
import { FacebookIcon, InstagramIcon, XIcon, YoutubeIcon } from '@/components/symbols/Icons';
import { cn } from '@/lib/cn';

const items = [
  { label: 'X (Twitter)', href: site.socials.x, Icon: XIcon },
  { label: 'Facebook', href: site.socials.facebook, Icon: FacebookIcon },
  { label: 'Instagram', href: site.socials.instagram, Icon: InstagramIcon },
  { label: 'YouTube', href: site.socials.youtube, Icon: YoutubeIcon },
];

/** Social circles. The link is a 44px target; the visible circle is 34px (top bar) or 40px (footer). */
export function Socials({ tone, className }: { tone: 'dark' | 'saffron'; className?: string }) {
  return (
    <nav aria-label="Social media" className={cn('flex', tone === 'dark' ? 'gap-0' : 'gap-0.5', className)}>
      {items.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          rel="noopener"
          className="group grid size-11 place-items-center rounded-full"
        >
          <span
            className={cn(
              'grid place-items-center rounded-full text-white transition-colors duration-300',
              tone === 'dark'
                ? 'size-[34px] bg-[#111418] group-hover:bg-saffron-600'
                : 'size-10 bg-saffron-600 group-hover:bg-saffron-700',
            )}
          >
            <Icon size={tone === 'dark' ? 14 : 15} />
          </span>
        </a>
      ))}
    </nav>
  );
}
