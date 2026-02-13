import axios from 'axios'
import * as cheerio from 'cheerio'
import type { JobInput } from '../services/jobService'

export async function scrapeRemoteBoard(): Promise<JobInput[]> {
  // Using remoteok as a simple remote job board example
  const url = 'https://remoteok.com/remote-dev-jobs'
  const res = await axios.get(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119 Safari/537.36',
    },
  })

  const $ = cheerio.load(res.data)
  const jobs: JobInput[] = []

  $('tr.job').slice(0, 20).each((_, el) => {
    const row = $(el)
    const title = row.find('a[itemprop="url"] h2').text().trim()
    const company = row.find('span.companyLink span[itemprop="name"]').text().trim()
    const location = row.find('.location').first().text().trim() || 'Remote'
    const tags = row
      .find('.tags .tag')
      .map((__, t) => $(t).text().trim())
      .get()
      .join(', ')
    const linkPath = row.find('a[itemprop="url"]').attr('href') || ''
    const fullUrl = linkPath ? new URL(linkPath, 'https://remoteok.com').toString() : url

    jobs.push({
      title: title || 'Unknown remote role',
      company: company || 'Unknown company',
      location,
      salary: null,
      jobType: 'Remote',
      description: `Remote role. Skills / tags: ${tags || 'n/a'}`,
      source: 'remoteok',
      url: fullUrl,
    })
  })

  return jobs
}

