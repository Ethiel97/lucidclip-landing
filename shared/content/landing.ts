export interface CardModel {
  icon: string,
  title: string,
  description: string,
  color?: string,
  /** Bento micro-visual rendered above the copy (features grid only) */
  visual?: 'search' | 'history' | 'context' | 'exclusions' | 'sync' | 'ai',
}

export type ProblemSolutionTone = 'problem' | 'solution';

export interface ProblemSolutionItem extends Omit<CardModel, 'description'> {
  label: string,
  tone: ProblemSolutionTone
  description: string[]
}

export interface PricingCta {
  label: string
  href: string
  variant?: 'primary' | 'soft'
  helper?: string
}

export interface PricingPlan {
  name: string
  price: string
  cadence: string
  description: string
  features: string[]
  badge?: string
  cta: PricingCta
}

export interface PricingFaqItem {
  question: string
  answer: string
}

export interface PricingContent {
  hero: {
    badge: string
    headline: { primary: string; secondary: string }
    subheadline: string
    cta: {
      primary: string
      secondary: string
    }
  }
  plans: {
    eyebrow?: string
    headline: string
    items: PricingPlan[]
    footnote: string
  }
  faq: {
    eyebrow?: string
    headline: string
    items: PricingFaqItem[]
  }
}

export interface DownloadPlatformCta {
  label: string
  href?: string
  disabled?: boolean
}

export interface DownloadPlatformCard {
  id: 'macos' | 'windows'
  title: string
  subtitle: string
  description?: string
  bullets?: string[]
  icon: string
  cta: DownloadPlatformCta
  footnote?: string
  helper?: string
}

export interface DownloadInstallStep {
  title: string
  description: string
  shortcut?: string
  suffix?: string
}

export interface DownloadContent {
  hero: {
    eyebrow?: string
    title: string
    subheadline: string
  }
  platforms: {
    items: DownloadPlatformCard[]
  }
  requirements: string
  installation: {
    title: string
    steps: DownloadInstallStep[]
  }
}

export type ComparisonValue = 'yes' | 'no' | 'soon'

export interface ComparisonColumn {
  label: string
  sublabel?: string
}

export interface ComparisonRow {
  title: string
  values: ComparisonValue[]
}

export interface ComparisonContent {
  eyebrow?: string
  headline: string
  columns: ComparisonColumn[]
  rows: ComparisonRow[]
  footnote: string
  cta: {
    label: string
    href: string
  }
}

export interface PrivacyPageContent {
  hero: {
    badge: string
    title: string
    subheadline: string
  }
  protection: {
    title: string
    items: CardModel[]
  }
  appExclusions: {
    title: string
    body: string
    listItems: string[]
  }
  neverDo: {
    title: string
    items: string[]
  }
  disclaimer: {
    title: string
    body: string
  }
}

export interface AboutStoryContent {
  title: string
  body: string
}

export interface AboutFlutterContent {
  title: string
  body: string
  listItems: string[]
}

export interface AboutContent {
  hero: {
    eyebrow?: string
    title: string
    subheadline: string
  }
  story: AboutStoryContent
  philosophy: {
    title: string
    items: CardModel[]
  }
  builtWithFlutter: AboutFlutterContent
}

export interface FeaturedItem {
  label: string
  href: string
  icon: string
}

export interface FeaturedContent {
  title: string
  items: FeaturedItem[]
}

export type DemoClipKind = 'Text' | 'Link' | 'Snippet'

export interface DemoClip {
  id: number
  kind: DemoClipKind
  text: string
  source: string
  when: string
}

export interface ClipDemoContent {
  searchLabel: string
  incognitoOn: string
  incognitoOff: string
  empty: string
  hint: string
  hintAction: string
  hintSentence: string
  incognitoNotice: string
  pageSource: string
  clips: DemoClip[]
}

export interface LandingContent {
  demo: ClipDemoContent
  nav: {
    logo: string
    links: Array<{ label: string; href: string }>
    cta: string
  }
  hero: {
    headline: string
    subheadline: string
    cta: {
      primary: string
      secondary: string
    }
  },
  productPreview: {
    badge?: string,
    headline: { primary: string, secondary: string },
    description: string,
    demo: {
      title: string,
      ignoredLabel: string,
      apps: Array<{ name: string, sample: string, ignored: boolean }>
    }
  },

  problemSolution: {
    eyebrow?: string,
    items: Array<ProblemSolutionItem>,
    headline: string,
  },
  features: {
    eyebrow?: string
    headline: string
    items: Array<CardModel>,
  }
  pro: {
    badge: string,
    headline: string,
    subheadline: string,
    items: string[],
    cta: {
      label: string,
      helper: string
    }

  },
  privacy: {
    eyebrow?: string
    headline: string
    features: Array<CardModel>
  },
  footer: {
    tagline: string
    links: Array<{
      title: string
      items: Array<{ label: string; href: string }>
    }>
    social: Array<{
      icon: string
      href: string
      label: string
    }>
    copyright: string
  }

  checkout: {
    success: {
      title: string
      subtitle: string
      message: string
      primaryCtaLabel: string
      secondaryCtaLabel: string
      footerNote: string
    }

    failure: {
      title: string
      subtitle: string
      message: string
      primaryCtaLabel: string
      secondaryCtaLabel: string
      footerNote: string
    }
  }

  pricing: PricingContent
  download: DownloadContent
  comparison: ComparisonContent
  privacyPage: PrivacyPageContent
  aboutPage: AboutContent
  featuredOn: FeaturedContent
}

export const landingContent: LandingContent = {
  nav: {
    logo: 'LucidClip',
    links: [
      {label: 'Home', href: '/'},
      {label: 'Pricing', href: '/pricing'},
      {label: 'Download', href: '/download'},
      {label: 'Privacy', href: '/privacy'},
      {label: 'About', href: '/about'}
    ],
    cta: 'Get LucidClip'
  },
  // The demo of the hero repeats what the app does: search, paste back, incognito mode.
  demo: {
    searchLabel: 'Search',
    incognitoOn: 'Disable incognito mode',
    incognitoOff: 'Enable incognito mode',
    empty: 'Nothing matches this search.',
    hint: 'Try it: copy any text on this page and it lands here.',
    hintAction: 'Copy this sentence',
    hintSentence: 'Your clipboard is not temporary. Treat it like working memory.',
    incognitoNotice: 'Incognito is on. Nothing you copy is saved.',
    pageSource: 'This page',
    clips: [
      {id: 1, kind: 'Snippet', text: "import { Transform } from 'class-transformer'", source: 'WebStorm', when: '2 min ago'},
      {id: 2, kind: 'Link', text: 'https://docs.flutter.dev/platform-integration', source: 'Safari', when: '9 min ago'},
      {id: 3, kind: 'Text', text: 'Invoice 2041 is due on the 15th', source: 'Mail', when: '24 min ago'},
      {id: 4, kind: 'Snippet', text: 'SELECT id, email FROM users LIMIT 20;', source: 'TablePlus', when: '1 hour ago'},
      {id: 5, kind: 'Text', text: 'Gate B14, boarding at 18:40', source: 'Messages', when: '3 hours ago'},
      {id: 6, kind: 'Snippet', text: 'flutter build macos --release', source: 'Terminal', when: 'Yesterday'}
    ]
  },
  hero: {
    headline: 'Your Clipboard, upgraded.',
    subheadline: 'A private clipboard history for macOS and Windows. Find anything you copied, instantly.',
    cta: {
      primary: 'Download LucidClip',
      secondary: 'See it in action'
    }
  },

  problemSolution: {
    eyebrow: 'Why LucidClip',
    headline: 'Why default clipboards break focus',
    items: [
      {
        label: 'The Problem',
        tone: 'problem',
        icon: 'i-lucide-x',
        title: 'A clipboard that forgets',
        color: 'error',
        description: [
          'Holds one copy at a time',
          'Overwrites what came before',
          'Loses the context'
        ]
      },
      {
        label: 'The Solution',
        tone: 'solution',
        icon: 'i-lucide-sparkles',
        title: 'A clipboard that understands your work',
        color: 'primary',
        description: [
          'Keeps what you copy',
          'Finds it instantly',
          'Explains, summarizes, and translates it'
        ]
      }
    ]
  },

  productPreview: {
    headline: {
      primary: 'Exclude what should',
      secondary: 'never be captured'
    },
    badge: 'Privacy by design',
    description: 'Turn an app off, right from one of its clips. Nothing you copy there is saved.',
    demo: {
      title: 'Tracked apps',
      ignoredLabel: 'Not saved',
      apps: [
        {name: '1Password', sample: '••••••••••••', ignored: true},
        {name: 'VS Code', sample: 'const user = await db.users.find(id)', ignored: false},
        {name: 'Slack', sample: 'Standup moved to 10:30', ignored: false},
        {name: 'Terminal', sample: 'git rebase --continue', ignored: false}
      ]
    }
  },

  features: {
    eyebrow: 'Features',
    headline: 'Features that stay out of your way',
    items: [
      {
        icon: 'i-lucide-search',
        title: 'Smart Search',
        description: 'Find any clip instantly.'
      },
      {
        icon: 'i-lucide-list-checks',
        title: 'Group Paste',
        description: 'Select several clips. Paste them all.'
      },
      {
        icon: 'i-lucide-timer',
        title: 'Private Session',
        description: 'Stop saving for 15 minutes or an hour. It resumes by itself.'
      },
      {
        icon: 'i-lucide-hourglass',
        title: 'Time Left',
        description: 'See when each clip will be deleted.'
      },
      {
        icon: 'i-lucide-sparkles',
        title: 'Clipboard AI (Pro)',
        description: 'Explain, summarize, translate.'
      },
      {
        icon: 'i-lucide-cloud',
        title: 'Sync (Pro)',
        description: 'Your clips on every device, if you want.'
      },
      {
        icon: 'i-lucide-scan-text',
        title: 'Screenshot Text (soon)',
        description: 'Take a screenshot. LucidClip copies the text.'
      }
    ],

  },

  pro: {
    badge: 'PRO',
    headline: 'Power features for serious workflows',

    subheadline: 'For people who copy and paste all day.',
    items: ['Unlimited History', 'Retention Control', 'App Exclusions', 'Clipboard AI'],
    cta: {
      label: 'Upgrade to Pro',
      helper: 'Unlock Pro inside the app.'
    }
  },


  privacy: {
    eyebrow: 'Privacy',
    headline: 'Privacy-first, always',
    features: [
      {
        icon: 'i-lucide-hard-drive',
        title: 'Local-first by default',
        description: 'Your history lives in a private database on your device.'
      },
      {
        icon: 'i-lucide-lock',
        title: 'Explicit control',
        description: 'You choose what is kept, and for how long.'
      },
      {
        icon: 'i-lucide-eye-off',
        title: 'App-level privacy zones (Pro)',
        description: 'Sensitive apps are ignored entirely.'
      }
    ]
  },
  footer: {
    tagline: 'A private clipboard manager for macOS and Windows.',
    links: [
      {
        title: 'Product',
        items: [
          {label: 'Download', href: '/download'},
          {label: 'Pricing', href: '/pricing'},
          {label: 'Privacy', href: '/privacy'}
        ]
      },
      {
        title: 'Company',
        items: [
          {label: 'About', href: '/about'},
          {label: 'Privacy Policy', href: '/privacy-policy'},
          {label: 'Terms', href: '/terms'},
          {label: 'Contact', href: 'mailto:support@lucidclip.app'}
        ]
      },
    ],
    social: [
      // {icon: 'i-simple-icons-x', href: 'https://x.com/lucidclip', label: 'X (Twitter)'},
      // {icon: 'i-simple-icons-github', href: 'https://github.com/lucidclip', label: 'GitHub'},
      {icon: 'i-simple-icons-discord', href: 'https://discord.gg/csbBSrhy6w', label: 'Join LucidClip lab'}
    ],
    copyright: `© ${new Date().getFullYear()} LucidClip. All rights reserved.`
  },
  checkout: {
    success: {
      title: 'Subscription activated 🎉',
      subtitle: 'You now have full access to LucidClip Pro.',
      message: 'A confirmation email is on its way.',
      primaryCtaLabel: 'Open LucidClip',
      secondaryCtaLabel: 'Back to website',
      footerNote: 'You can close this page once the app opens.'
    },

    failure: {
      title: 'Checkout canceled',
      subtitle: 'No payment was made.',
      message: 'To try again, restart the upgrade in LucidClip.',
      primaryCtaLabel: 'Return to LucidClip',
      secondaryCtaLabel: 'Back to website',
      footerNote: 'You can close this page once the app opens.'
    }
  },
  pricing: {
    hero: {
      badge: 'Pricing',
      headline: {
        primary: 'Simple pricing',
        secondary: 'for serious workflows'
      },
      subheadline: 'Start free. Upgrade for unlimited history and AI.',
      cta: {
        primary: 'Download LucidClip',
        secondary: 'Compare plans'
      }
    },
    plans: {
      eyebrow: 'Plans',
      headline: 'Choose your plan',
      items: [
        {
          name: 'Free',
          price: '$0',
          cadence: 'forever',
          description: 'The essentials.',
          features: [
            'Basic history',
            'Instant search and filters',
            'Keyboard-first',
            'Source app on every clip',
            'Local storage'
          ],
          cta: {
            label: 'Download LucidClip',
            href: '/download',
            variant: 'soft'
          }
        },
        {
          name: 'Pro',
          price: '$4',
          cadence: 'per month',
          description: 'For daily use.',
          features: [
            'Everything in Free, plus:',
            'Unlimited history',
            'Retention control',
            'App exclusions',
            'Pinned clips and tags',
            'Advanced search',
            'AI: explain, summarize, translate',
            'Sync across devices',
            'Automation rules'
          ],
          badge: 'Most popular',
          cta: {
            label: 'Download LucidClip',
            href: '/download',
            variant: 'primary'
          }
        },
        {
          name: 'Pro Annual',
          price: '$38',
          cadence: 'per year',
          description: 'Best value for daily use.',
          features: [
            'Everything in Free, plus:',
            'Unlimited history',
            'Retention control',
            'App exclusions',
            'Pinned clips and tags',
            'Advanced search',
            'AI: explain, summarize, translate',
            'Sync across devices',
            'Automation rules'
          ],
          cta: {
            label: 'Download LucidClip',
            href: '/download',
            variant: 'soft'
          }
        },
        {
          name: 'Lifetime',
          price: '$80',
          cadence: 'one-time',
          description: 'Pay once, keep Pro forever.',
          features: [
            'Everything in Pro, plus:',
            'Priority support'
          ],
          cta: {
            label: 'Download LucidClip',
            href: '/download',
            variant: 'soft'
          }
        }
      ],
      footnote: 'Early supporter pricing, per user. Cancel anytime.'
    },
    faq: {
      eyebrow: 'FAQ',
      headline: 'Pricing FAQ',
      items: [
        {
          question: 'Is LucidClip free to start?',
          answer: 'Yes, forever. History and search are included.'
        },
        {
          question: 'What platforms are supported?',
          answer: 'macOS and Windows.'
        },
        {
          question: 'Can I cancel Pro anytime?',
          answer: 'Yes, from your account.'
        },
        {
          question: 'Is there a lifetime option?',
          answer: 'Yes. You pay once and keep Pro forever.'
        }
      ]
    }
  },
  download: {
    hero: {
      eyebrow: 'Download',
      title: 'Download LucidClip',
      subheadline: 'For macOS and Windows. Linux is coming soon.'
    },
    platforms: {
      items: [
        {
          id: 'macos',
          title: 'macOS',
          subtitle: 'macOS 12.0 or later',
          icon: 'i-lucide-apple',
          bullets: [
            'Intel and Apple Silicon',
            'Menu bar access',
            '~50 MB download'
          ],
          cta: {
            label: 'Download for macOS',
            href: 'https://downloads.lucidclip.app/macos/LucidClip-latest.dmg'
          },
          footnote: 'Version 1.0.0 • Released January 2026'
        },
        {
          id: 'windows',
          title: 'Windows',
          subtitle: 'Windows 10 or later',
          icon: 'i-lucide-monitor',
          description: '',
          bullets: [
            'Quick paste',
            'System tray access',
            '~35 MB download'
          ],
          cta: {
            label: 'Download for Windows',
            href: 'https://apps.microsoft.com/store/detail/9MW4C2KH91P5?cid=DevShareMCLPCS',
            disabled: false
          },
          helper: 'On the Microsoft Store'
        }
      ]
    },
    requirements: '100 MB of free space. 4 GB of RAM recommended.',
    installation: {
      title: 'Ready in four steps',
      steps: [
        {
          title: 'Download the app',
          description: 'Pick your platform above.'
        },
        {
          title: 'Open the installer',
          description: 'On macOS, drag LucidClip to Applications.'
        },
        {
          title: 'Grant permissions',
          description: 'LucidClip needs clipboard and accessibility access.'
        },
        {
          title: 'Open your history',
          description: 'Press',
          shortcut: '⌘/Ctrl + Shift + V'
        }
      ]
    }
  },
  comparison: {
    eyebrow: 'Comparison',
    headline: 'Built for clipboard-first workflows',
    columns: [
      {label: 'Feature'},
      {label: 'LucidClip', sublabel: 'Clipboard-centric'},
      {label: 'Raycast'},
      {label: 'Alfred'}
    ],
    rows: [
      {
        title: 'Clipboard history',
        values: ['yes', 'yes', 'yes']
      },
      {
        title: 'Pinned clips',
        values: ['yes', 'yes', 'yes']
      },
      {
        title: 'Local storage',
        values: ['yes', 'yes', 'yes']
      },
      {
        title: 'Clipboard AI',
        values: ['yes', 'yes', 'no']
      },
      {
        title: 'Text from screenshots',
        values: ['soon', 'yes', 'no']
      },
      {
        title: 'Windows and macOS',
        values: ['yes', 'yes', 'no']
      },
      {
        title: 'Private session with a timer',
        values: ['yes', 'no', 'no']
      },
      {
        title: 'Select and paste several clips',
        values: ['yes', 'no', 'no']
      },
      {
        title: 'Time left on each clip',
        values: ['yes', 'no', 'no']
      },
      {
        title: 'Undo after deleting',
        values: ['yes', 'no', 'no']
      },
      {
        title: 'Code snippet detection',
        values: ['yes', 'no', 'no']
      }
    ],
    footnote: 'Built-in features, from the Raycast and Alfred help pages. Checked January 2027.',
    cta: {
      label: 'Download LucidClip',
      href: '/download'
    }
  },
  privacyPage: {
    hero: {
      badge: 'Privacy-First Design',
      title: 'Your clipboard, your data, your device.',
      subheadline: 'Clipboard data is sensitive. It should never leave your device without your explicit permission.'
    },
    protection: {
      title: 'How we protect your privacy',
      items: [
        {
          icon: 'i-lucide-hard-drive',
          title: 'Local history',
          description: 'Your clips are stored and searched on your device.'
        },
        {
          icon: 'i-lucide-clock',
          title: 'Retention Control',
          description: 'Clips are deleted when you decide: after 1 day, 7 days, 30 days, or never.'
        },
        {
          icon: 'i-lucide-cloud',
          title: 'Optional sync',
          description: 'Nothing syncs across devices unless you turn it on.'
        }
      ]
    },
    appExclusions: {
      title: 'App Exclusions (Pro)',
      body: 'While an excluded app is active, LucidClip saves nothing.',
      listItems: ['Password managers', 'Banking and finance apps', 'Healthcare apps']
    },
    neverDo: {
      title: 'What we never do',
      items: ['Sell your data', 'Show ads', 'Access your clipboard without permission']
    },
    disclaimer: {
      title: 'Important Disclaimer',
      body: 'LucidClip is a productivity tool, not a security tool. It is not designed to secure sensitive data, so do not rely on it as your only protection. Keep confidential data in a password manager or an encrypted vault.'
    }
  },
  aboutPage: {
    hero: {
      eyebrow: 'About',
      title: 'Built for people who live in the flow.',
      subheadline: "Existing clipboard managers weren't built for clipboard-first workflows. So we built one."
    },
    story: {
      title: 'The Story',
      body: 'The clipboard is working memory. Most tools treat it as an extra, bolted onto a launcher or a productivity suite. LucidClip does one job, and it is made by people who need it every day.'
    },
    philosophy: {
      title: 'Our Philosophy',
      items: [
        {
          icon: 'i-lucide-target',
          title: 'Do one thing well',
          description: 'A clipboard manager, not a productivity suite.'
        },
        {
          icon: 'i-lucide-shield',
          title: 'Privacy by default',
          description: 'Local-first is a requirement, not a feature.'
        },
        {
          icon: 'i-lucide-sparkles',
          title: 'Tools should disappear',
          description: 'One keystroke opens it. Then it gets out of your way.'
        }
      ]
    },
    builtWithFlutter: {
      title: 'Built with Flutter',
      body: 'Native code on each platform. No Electron, no web views.',
      listItems: [
        'Flutter for the interface',
        'SQLite for the local database',
        'The clipboard APIs of macOS and Windows',
        'Linux in active development'
      ]
    }
  },
  featuredOn: {
    title: 'Featured on',
    items: [
      {
        label: 'Peerlist',
        href: 'https://peerlist.io/enthusiastdev/project/lucidclip--privacyfirst-clipboard-manager',
        icon: 'i-simple-icons-peerlist'
      },
      {
        label: 'Product Hunt',
        href: 'https://www.producthunt.com/products/lucidclip?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-lucidclip',
        icon: 'i-simple-icons-producthunt'
      }
    ]
  }

}
