import cron from 'node-cron'
import { scrapeIndeed } from '../lib/scrapers/indeedScraper'
import { scrapeRemoteBoard } from '../lib/scrapers/remoteScraper'
import { upsertJobs } from '../lib/services/jobService'

async function runScrapeOnce() {
  console.log('[cron] Starting scrape cycle')
  try {
    const [indeedJobs, remoteJobs] = await Promise.all([scrapeIndeed(), scrapeRemoteBoard()])
    await upsertJobs([...indeedJobs, ...remoteJobs])
    console.log(
      `[cron] Scrape complete. Indeed=${indeedJobs.length}, Remote=${remoteJobs.length}`,
    )
  } catch (e) {
    console.error('[cron] Scrape failed', e)
  }
}

// run once on startup
void runScrapeOnce()

// then every 10 minutes
cron.schedule('*/1 * * * *', () => {
  void runScrapeOnce()
})

console.log('[cron] Scheduler initialised (every 10 minutes)')

