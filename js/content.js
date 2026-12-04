/* ============ EDIT YOUR CONTENT HERE ============ */
export const CONTENT = {
  skills: [
    {n:"Python", note:"APIs, ML, automation"},
    {n:"TypeScript", note:"Next.js, React"},
    {n:"JavaScript", note:"Vite, React"},
    {n:"React / Next.js", note:"full-stack apps"},
    {n:"FastAPI", note:"REST backends"},
    {n:"PostgreSQL", note:"Prisma, pgvector"},
    {n:"AWS", note:"Bedrock, SageMaker, Lambda, S3"},
    {n:"SQL", note:"Athena, Postgres"},
    {n:"Java / C++", note:"coursework"},
    {n:"Tailwind CSS", note:"UI styling"},
    {n:"Git & GitHub", note:"daily"}
  ],

  certs: [
    {n:"AWS Certified Solutions Architect", note:"Associate"},
    {n:"AWS Certified Machine Learning", note:"Specialty"},
    {n:"AWS Certified Security", note:"Specialty"},
    {n:"AWS Certified AI Practitioner", note:"Foundational"}
  ],

  projects: [
    {t:"Screenshot Inbox", d:"An AI screenshot manager. Gemini classifies each image, infers why you saved it, and writes searchable descriptions, so you can find screenshots in plain English with pgvector semantic search. Uploads go straight to Vercel Blob to get past serverless size limits.", s:["Next.js","TypeScript","PostgreSQL","Prisma","pgvector","Gemini"], c:"#66023C", live:"https://screenshot-inbox-zeta.vercel.app/", code:"https://github.com/yanniewu/screenshot-inbox"},
    {t:"Concert Tracker", d:"Search concerts for several artists at once by location and date. A FastAPI backend handles geocoding, caching, retries, and Ticketmaster rate limits so results stay reliable.", s:["React","Vite","FastAPI","Python","Ticketmaster API"], c:"#C5D2F8", live:"https://concert-tracker-tau.vercel.app/", code:"https://github.com/yanniewu/concert-tracker/"}
  ],

  jobs: [
    {when:"Sep 2025 – Sep 2026", location: "", role:"Career break", org:"Travel & volunteering", pts:[
      "Traveled and volunteered with different communities and cultures.",
      "Built Screenshot Inbox and Concert Tracker to get back into full-stack development."]},
    {when:"May 2024 – Jul 2025", location: "New York, NY", role:"Associate Solutions Architect, AI/ML", org:"Amazon Web Services", pts:[
      "Built a Python workshop for Amazon Bedrock Agents showing three metadata-filtering approaches, with automated setup and cleanup.",
      "Designed a proof-of-concept AI telehealth platform (video, chat, clinical notes, scheduling, identity verification) on Bedrock, S3, and Lambda. Presented the business proposal with architecture, cost analysis, and deliverables."]},
    {when:"May – Aug 2023", location: "New York, NY", role:"Solutions Architect Intern, WWSO Analytics", org:"Amazon Web Services", pts:[
      "Built a three-stage NLP pipeline on SageMaker with Flan-T5, Llama 2, and BART to extract topics and classify 10,000+ support records. Delivered the results with S3, Athena SQL, and QuickSight dashboards."]},
    {when:"May – Aug 2022", location: "New York, NY", role:"Solutions Architect Intern, WWSO Analytics", org:"Amazon Web Services", pts:[
      "Built an automated tool in Python for real-time error log analysis. Created a metrics reporting dashboard in OpenSearch and wrote a YAML CloudFormation template for automatic deployment.",
      "Cut time spent on error log analysis by 90%."]},
    {when: "2020-2024", location: "Charlottesville, VA", role: "B.S. Computer Science", org: "University of Virginia", pts: ["GPA: 3.7/4.0.", "Coursework: Machine Learning, Operating Systems, Computer Architecture, Cybersecurity, Algorithms."]}
  ],

  hobbies: [
    {t:"Travel", s:"", c:"#66023C", r:-3, gallery:"travel"},
    {t:"Skateboarding", s:"", c:"#C5D2F8", r:2},
    {t:"Running", s:"", c:"#CAD183", r:-1.5, run:true},
    {t:"Hiking", s:"", c:"#66023C", r:3},
    {t:"Art", s:"", c:"#C5D2F8", r:-2, art: true}
  ]
};
/* ================================================= */
