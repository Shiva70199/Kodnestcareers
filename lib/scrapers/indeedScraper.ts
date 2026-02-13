import puppeteer from 'puppeteer'
import type { JobInput } from '../services/jobService'

export async function scrapeIndeed(): Promise<JobInput[]> {
  const searchUrl = 'https://www.indeed.com/jobs?q=software+engineer&l=remote'

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  })

  try {
    const page = await browser.newPage()
    await page.goto(searchUrl, { waitUntil: 'networkidle2', timeout: 60000 })

    const jobs = await page.$$eval('div.job_seen_beacon', (cards) =>
      cards.slice(0, 20).map((card) => {
        const title =
          (card.querySelector('h2 span')?.textContent || '').trim() ||
          (card.querySelector('a[data-testid="jobTitle"]')?.textContent || '').trim()
        const company = (card.querySelector('span.companyName')?.textContent || '').trim()
        const location = (card.querySelector('div.companyLocation')?.textContent || '').trim()
        const salary =
          (card.querySelector('div.salary-snippet-container')?.textContent || '').trim() || null
        const summary = (card.querySelector('div.job-snippet')?.textContent || '').trim()
        const urlPath = (card.querySelector('a[data-jk]') as HTMLAnchorElement | null)?.getAttribute(
          'href',
        )

        return {
          title: title || 'Unknown role',
          company: company || 'Unknown company',
          location: location || 'Remote',
          salary: salary,
          jobType: 'Unknown',
          description: summary || 'No description provided.',
          source: 'indeed',
          url: urlPath ? new URL(urlPath, 'https://www.indeed.com').toString() : searchUrl,
        }
      }),
    )

    return jobs
  } finally {
    await browser.close()
  }
}

