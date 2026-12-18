import { workData, profWork } from '@/data/work'
import { skillsList } from '@/data/skills'
import { NextResponse } from 'next/server'

// Built once at export time into _static/portfolio.json for other sites to read.
export const dynamic = 'force-static'

type Work = { title: string, desc: string, img_url: { src: string }, url: string }

const toEntry = (w: Work) => ({ title: w.title, desc: w.desc, img_url: w.img_url.src, url: w.url })

export function GET() {
  return NextResponse.json({
    freelance: profWork.map(toEntry),
    school: workData.map(toEntry),
    skills: skillsList,
  })
}
