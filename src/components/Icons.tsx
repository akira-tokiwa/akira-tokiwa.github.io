import type { ReactNode, SVGProps } from 'react'

interface IconProps {
  size?: number
}

/* Brand marks (filled) */
function Filled({ size = 18, children }: IconProps & { children: ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export const GitHubIcon = (p: IconProps) => (
  <Filled {...p}>
    <path d="M12 1.5C6.2 1.5 1.5 6.2 1.5 12c0 4.64 3.01 8.58 7.18 9.97.53.1.72-.23.72-.51 0-.25-.01-1.08-.01-1.96-2.92.63-3.54-1.24-3.54-1.24-.48-1.21-1.17-1.54-1.17-1.54-.95-.65.07-.64.07-.64 1.06.07 1.61 1.08 1.61 1.08.94 1.6 2.46 1.14 3.06.87.1-.68.37-1.14.67-1.4-2.33-.26-4.78-1.17-4.78-5.19 0-1.15.41-2.09 1.08-2.82-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.08a10 10 0 0 1 5.26 0c2.01-1.36 2.89-1.08 2.89-1.08.57 1.45.21 2.52.1 2.79.67.73 1.08 1.67 1.08 2.82 0 4.03-2.45 4.92-4.79 5.18.38.33.71.97.71 1.96v2.91c0 .28.19.62.73.51A10.5 10.5 0 0 0 22.5 12c0-5.8-4.7-10.5-10.5-10.5Z" />
  </Filled>
)

export const LinkedInIcon = (p: IconProps) => (
  <Filled {...p}>
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 17.34v-7.17H5.96v7.17h2.38ZM7.15 9.19a1.38 1.38 0 1 0 0-2.76 1.38 1.38 0 0 0 0 2.76Zm10.89 8.15V13.4c0-1.93-.42-3.42-2.67-3.42-1.09 0-1.82.6-2.12 1.16h-.03v-.97h-2.28v7.17h2.38v-3.55c0-.94.18-1.84 1.34-1.84 1.14 0 1.16 1.07 1.16 1.9v3.49h2.22Z" />
  </Filled>
)

export const XIcon = (p: IconProps) => (
  <Filled {...p}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
  </Filled>
)

export const ZennIcon = (p: IconProps) => (
  <Filled {...p}>
    <path d="M.264 23.771h4.984a.807.807 0 0 0 .645-.352L19.614.874c.176-.293-.029-.645-.381-.645h-4.72a.627.627 0 0 0-.557.323L.03 23.361c-.088.176.029.41.234.41Zm17.181-.352 6.479-10.408a.477.477 0 0 0-.41-.733h-4.691a.517.517 0 0 0-.44.235l-6.655 10.643c-.176.264.029.616.352.616h4.779a.648.648 0 0 0 .586-.353Z" />
  </Filled>
)

export const OrcidIcon = (p: IconProps) => (
  <Filled {...p}>
    <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0ZM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947Zm-.722 3.038h1.444v10.041H6.647V7.416Zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.025-5.325 5.025h-3.919V7.416Zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222Z" />
  </Filled>
)

export const ScholarIcon = (p: IconProps) => (
  <Filled {...p}>
    <path d="M5.242 13.769 0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269ZM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14Z" />
  </Filled>
)

/* UI icons (stroked, 24px grid; geometry follows the Lucide set, ISC licence) */
function Stroked({ size = 16, children, ...rest }: IconProps & SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  )
}

export const ArrowUpRight = (p: IconProps & { className?: string }) => (
  <Stroked {...p}>
    <path d="M7 7h10v10M7 17 17 7" />
  </Stroked>
)
export const Check = (p: IconProps) => (
  <Stroked {...p}>
    <path d="M20 6 9 17l-5-5" />
  </Stroked>
)
export const Copy = (p: IconProps) => (
  <Stroked {...p}>
    <rect x="8" y="8" width="14" height="14" rx="2" />
    <path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" />
  </Stroked>
)
export const Download = (p: IconProps) => (
  <Stroked {...p}>
    <path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" />
  </Stroked>
)
export const Mail = (p: IconProps) => (
  <Stroked {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </Stroked>
)
export const Pause = (p: IconProps) => (
  <Stroked {...p}>
    <rect x="6" y="4" width="4" height="16" rx="1" />
    <rect x="14" y="4" width="4" height="16" rx="1" />
  </Stroked>
)
export const Play = (p: IconProps) => (
  <Stroked {...p}>
    <path d="M6 3 20 12 6 21Z" />
  </Stroked>
)
export const Menu = (p: IconProps) => (
  <Stroked {...p}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </Stroked>
)
export const Close = (p: IconProps) => (
  <Stroked {...p}>
    <path d="M18 6 6 18M6 6l12 12" />
  </Stroked>
)
export const Moon = (p: IconProps & { className?: string }) => (
  <Stroked {...p}>
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </Stroked>
)
export const Sun = (p: IconProps & { className?: string }) => (
  <Stroked {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </Stroked>
)
