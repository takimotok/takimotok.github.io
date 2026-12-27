// Renders the English resume to PDF for job applications.
// RESUME_EMAIL (from .env, ignored by Git) is added to the PDF only,
// so the address never appears in the published .mdx.
import { readFile } from 'node:fs/promises'
import { mdToPdf } from 'md-to-pdf'

const SOURCE = './src/content/resumes/default.mdx'
const DEST = './src/content/resumes/Kengo_Takimoto_Resume.pdf'
const CONFIG = './src/config/md-to-pdf/index.json'
const ANCHOR = '[GitHub](https://github.com/takimotok) ·'

const config = JSON.parse(await readFile(CONFIG, 'utf-8'))
let content = await readFile(SOURCE, 'utf-8')

const email = process.env.RESUME_EMAIL
if (email) {
  if (!content.includes(ANCHOR)) {
    throw new Error(`Cannot add the email: "${ANCHOR}" not found in ${SOURCE}`)
  }
  content = content.replace(ANCHOR, () => `${email} · ${ANCHOR}`)
}

await mdToPdf({ content }, { ...config, dest: DEST })
console.log(`${DEST} (${email ? 'with' : 'WITHOUT'} email)`)
