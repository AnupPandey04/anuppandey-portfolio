import ngoLogo from './assets/company_logo/ngo-logo.png'
import gokboruLogo from './assets/company_logo/gokboru-logo.png'
import dpsLogo from './assets/education_logo/dps-logo.jpg'
import lpuLogo from './assets/education_logo/lpu-logo.png'
import waywise from './assets/work_logo/waywise.png'
import aura from './assets/work_logo/aura.png'
import dropout from './assets/work_logo/dropout.png'
import nfhs from './assets/work_logo/nfhs.png'
import wanderwise from './assets/projects/wanderwise.svg'
import messwise from './assets/projects/messwise.svg'
import scheduler from './assets/projects/scheduler.svg'

export const links = {
  github: 'https://github.com/AnupPandey04',
  linkedin: 'https://www.linkedin.com/in/anup-pandey-/',
  email: 'ansh47822@gmail.com',
  resume: 'https://drive.google.com/file/d/1WikIaudM2p2OsNT5y2iV8PuvIcwFoTjP/view?usp=drive_link',
}

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
]

export const projects = [
  {
    title: 'WanderWise AI',
    summary: 'An AI trip planner that builds itineraries around a destination, budget and trip length.',
    detail: 'I connected an Express app to Gemini and built a Jenkins pipeline to deploy a Docker container on AWS EC2. I used Terraform for infrastructure and Prometheus and Grafana to monitor the server. The public demo runs on Render.',
    image: wanderwise,
    tags: ['Node.js', 'Gemini', 'Docker', 'AWS', 'Jenkins', 'Terraform', 'Prometheus', 'Grafana'],
    repo: 'WanderWise-AI---chatbot',
    demo: 'https://wanderwise-ai-chatbot.onrender.com/',
  },
  {
    title: 'MessWise',
    summary: 'A dashboard that tracks food waste and forecasts meal demand using simulated data.',
    detail: 'How many meals should a dining hall prepare tomorrow? I used MongoDB to compare meals prepared, meals served and attendance. A random forest forecasts breakfast, lunch and dinner for seven days. The dashboard compares its error with a simple historical average.',
    image: messwise,
    tags: ['Python', 'MongoDB', 'Streamlit', 'scikit-learn', 'Pandas', 'Plotly'],
    repo: 'MessWise',
    demo: 'https://messwise.streamlit.app/',
  },
  {
    title: 'Email Scheduler',
    summary: 'A dashboard for scheduling messages, cancelling queued jobs and tracking delivery.',
    detail: 'I separated the API from the worker so a scheduled message can wait in Redis without holding an HTTP request open. BullMQ retries failed jobs with exponential backoff. MySQL stores each status change, and Ethereal captures test messages.',
    image: scheduler,
    tags: ['TypeScript', 'Redis', 'BullMQ', 'React', 'Express', 'MySQL', 'Drizzle', 'Nodemailer'],
    repo: 'email-scheduler',
  },
  {
    title: 'WayWise',
    summary: 'A property listing platform with location search, maps and guest reviews.',
    detail: 'I built WayWise during my MERN training. Hosts can create and update their own listings, while travellers can leave ratings and reviews. I used Passport for sign-in, Cloudinary for photos and MapTiler for geocoding.',
    image: waywise,
    tags: ['Node.js', 'Express', 'MongoDB', 'EJS', 'Passport.js', 'Cloudinary', 'MapTiler'],
    repo: 'WayWise',
    demo: 'https://waywise.onrender.com/',
  },
  {
    title: 'Early Student Dropout Prediction',
    summary: 'An early warning tool that estimates dropout risk from the first four weeks of course activity.',
    detail: 'I used the Open University Learning Analytics Dataset to compare logistic regression, random forest and XGBoost. The XGBoost model achieved a ROC-AUC of 0.76 on held-out data. A Flask app displays the estimated risk for a student.',
    image: dropout,
    tags: ['Python', 'XGBoost', 'Flask', 'scikit-learn', 'Pandas'],
    repo: 'early-student-dropout-prediction-oulad',
    demo: 'https://early-student-dropout-predictor.onrender.com/',
  },
  {
    title: 'India Health Analytics',
    summary: 'A Power BI dashboard for comparing health indicators across Indian states and districts.',
    detail: 'I combined state and district records from NFHS-5 with national survey trends from 1992 to 2021. Power Query handles data preparation, and DAX measures support comparisons across nutrition, maternal health and chronic disease indicators.',
    image: nfhs,
    tags: ['Power BI', 'DAX', 'Power Query', 'Data modelling'],
    repo: 'nfhs-india-health-analytics-dashboard',
  },
  {
    title: 'Aura',
    summary: 'A weather app for checking current conditions by city.',
    detail: 'I built a React interface that pulls temperature, humidity, and feels-like readings from OpenWeatherMap. The weather icon and summary change with the conditions in the selected city.',
    image: aura,
    tags: ['React', 'JavaScript', 'Vite', 'OpenWeatherMap'],
    repo: 'Aura---A-Live-Weather-Application',
    demo: 'https://aura-a-live-weather-application.vercel.app/',
  },
]

export const experiences = [
  {
    img: gokboruLogo,
    role: 'MERN stack trainee',
    company: 'Gokboru Tech',
    date: 'Jun – Jul 2025',
    desc: 'I spent six weeks building React interfaces and Express APIs. For my final project, I built and deployed WayWise, with separate permissions for property owners and review authors.',
  },
  {
    img: ngoLogo,
    role: 'Public health intern',
    company: 'Birsa Munda Welfare Foundation',
    date: 'Jun – Jul 2024',
    desc: 'I conducted household surveys in Baridih, Jamshedpur, and documented barriers to vaccination. I shared my findings with the team supporting the local tuberculosis prevention programme.',
  },
]

export const education = [
  {
    img: lpuLogo,
    school: 'Lovely Professional University',
    date: '2023 – 2027 (expected)',
    grade: '8.14 CGPA',
    degree: 'B.Tech in Computer Science and Engineering',
    desc: 'For my final-year capstone, I’m working with my team on AI-assisted interview practice in HandsOnHub.',
  },
  {
    img: dpsLogo,
    school: 'Dayanand Public School',
    date: '2022 – 2023',
    grade: '69.8%',
    degree: 'ISC Class XII, PCM with Computer Science',
  },
  {
    img: dpsLogo,
    school: 'Dayanand Public School',
    date: '2020 – 2021',
    grade: '76.2%',
    degree: 'ICSE Class X',
  },
]
