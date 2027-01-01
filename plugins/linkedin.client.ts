type Lintrk = { (action: string, data: unknown): void, q: unknown[] }

interface LinkedInWindow {
  _linkedin_data_partner_ids?: string[]
  lintrk?: Lintrk
}

const PARTNER_ID = '8735226'
const EVENTS = ['pointerdown', 'keydown', 'scroll'] as const

// LinkedIn Insight is heavy and sets third-party cookies: it waits for the first action of the visitor,
// so that it never slows down the first display.
export default defineNuxtPlugin(() => {
  const load = () => {
    EVENTS.forEach(event => window.removeEventListener(event, load))

    const target = window as unknown as LinkedInWindow
    target._linkedin_data_partner_ids = [...(target._linkedin_data_partner_ids ?? []), PARTNER_ID]
    if (!target.lintrk) {
      const queue: Lintrk = Object.assign(
        (action: string, data: unknown) => { queue.q.push([action, data]) },
        {q: [] as unknown[]}
      )
      target.lintrk = queue
    }

    const script = document.createElement('script')
    script.async = true
    script.src = 'https://snap.licdn.com/li.lms-analytics/insight.min.js'
    document.head.append(script)
  }

  EVENTS.forEach(event => window.addEventListener(event, load, {once: true, passive: true}))
})
