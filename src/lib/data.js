// CARDIORA demo content.
//
// IMPORTANT: Everything in this file is SAMPLE / DEMO content for a portfolio
// frontend. CARDIORA is not a real clinic. Doctor profiles are fictional
// placeholders, services describe what a real site *could* list, and articles
// are general information only — never medical advice, diagnosis or treatment.

export const SERVICE_CATEGORIES = ['All', 'Heart health', 'Preventive care', 'Everyday care'];

export const services = [
  {
    id: 'cardiology-consultation',
    name: 'Cardiology Consultation',
    category: 'Heart health',
    summary: 'A calm, unhurried conversation about heart-health concerns and next steps with a clinician.',
    details: 'Sample service description. In a live clinic this page would explain who the appointment is for, what to bring, and how follow-up works.',
    duration: '45 min (sample)',
  },
  {
    id: 'blood-pressure-review',
    name: 'Blood Pressure Review',
    category: 'Heart health',
    summary: 'Review recent readings together and talk through what the numbers mean in plain language.',
    details: 'Sample service description. Bring a list of recent readings and current medication, if any, so the conversation stays grounded in your own records.',
    duration: '30 min (sample)',
  },
  {
    id: 'ecg-assessment',
    name: 'ECG Assessment',
    category: 'Heart health',
    summary: 'A tracing of the heart\u2019s electrical activity, explained step by step before, during and after.',
    details: 'Sample service description. A real listing would state preparation guidance and how results are shared with you afterwards.',
    duration: '30 min (sample)',
  },
  {
    id: 'preventive-health-check',
    name: 'Preventive Health Check',
    category: 'Preventive care',
    summary: 'A structured once-over of everyday health markers, with time for your questions.',
    details: 'Sample service description. Screening choices depend on age, history and local guidelines — a clinician would confirm what applies to you.',
    duration: '60 min (sample)',
  },
  {
    id: 'cholesterol-review',
    name: 'Cholesterol & Lifestyle Review',
    category: 'Preventive care',
    summary: 'Understand a cholesterol result in context, and talk about realistic, sustainable habits.',
    details: 'Sample service description. No miracle promises — just a clear explanation and a plan you help shape.',
    duration: '30 min (sample)',
  },
  {
    id: 'vaccination-visit',
    name: 'Vaccination Visit',
    category: 'Preventive care',
    summary: 'Seasonal and routine vaccinations, booked at a time that suits your week.',
    details: 'Sample service description. A real clinic would list which vaccines are stocked and who is eligible under local guidance.',
    duration: '15 min (sample)',
  },
  {
    id: 'general-consultation',
    name: 'General Consultation',
    category: 'Everyday care',
    summary: 'For the everyday concerns that do not fit a label — start here and be guided onward.',
    details: 'Sample service description. If something needs specialist input, a real service would explain the referral path clearly.',
    duration: '30 min (sample)',
  },
  {
    id: 'follow-up-visit',
    name: 'Follow-Up Visit',
    category: 'Everyday care',
    summary: 'A shorter check-in to review progress, results, or how a plan is feeling day to day.',
    details: 'Sample service description. Follow-ups keep care continuous instead of starting from zero each time.',
    duration: '20 min (sample)',
  },
  {
    id: 'health-coaching',
    name: 'Health Coaching Session',
    category: 'Everyday care',
    summary: 'Support for building habits around movement, sleep and food — at your pace, without judgement.',
    details: 'Sample service description. Coaching complements clinical care; it does not replace diagnosis or treatment.',
    duration: '40 min (sample)',
  },
];

// Fictional placeholder profiles. No real people, no ratings, no patient counts.
export const doctors = [
  {
    id: 'sample-doctor-1',
    name: 'Dr. Amara Sample',
    role: 'Cardiologist (sample profile)',
    focus: 'Heart-health consultations and blood pressure reviews.',
    languages: 'English, Urdu (sample)',
    initials: 'AS',
  },
  {
    id: 'sample-doctor-2',
    name: 'Dr. Bilal Demo',
    role: 'Preventive Care Physician (sample profile)',
    focus: 'Health checks, screening conversations and lifestyle reviews.',
    languages: 'English (sample)',
    initials: 'BD',
  },
  {
    id: 'sample-doctor-3',
    name: 'Dr. Clara Example',
    role: 'General Practitioner (sample profile)',
    focus: 'Everyday concerns, follow-up visits and care coordination.',
    languages: 'English, French (sample)',
    initials: 'CE',
  },
  {
    id: 'sample-doctor-4',
    name: 'Dr. Daniel Placeholder',
    role: 'Health Coach (sample profile)',
    focus: 'Movement, sleep and habit-building support sessions.',
    languages: 'English (sample)',
    initials: 'DP',
  },
];

export const ARTICLE_CATEGORIES = ['All', 'Heart health', 'Everyday wellbeing', 'Visiting a clinic'];

export const articles = [
  {
    id: 'understanding-blood-pressure-readings',
    title: 'Understanding Blood Pressure Readings, in Plain Language',
    category: 'Heart health',
    readTime: '4 min read',
    excerpt: 'Two numbers, one story: what systolic and diastolic mean, and why one reading is rarely the whole picture.',
    body: [
      'A blood pressure reading is written as two numbers, such as 120/80. The first (systolic) reflects pressure when the heart beats; the second (diastolic) reflects pressure between beats. Both are measured in millimetres of mercury, written as mmHg.',
      'Single readings move around. Caffeine, a rushed walk to the clinic, a full bladder, or simply talking during the measurement can nudge numbers up. That is why clinicians usually look at patterns across several readings, taken seated and rested, rather than reacting to one result.',
      'Home readings can help build that pattern. Sitting quietly for a few minutes first, keeping feet flat and the arm supported, and noting the date and time all make the record more useful when you review it together.',
      'This article is general information only. What a reading means for you personally depends on your history and other factors, and is a conversation for a qualified clinician — not something a website can decide.',
    ],
  },
  {
    id: 'preparing-for-a-clinic-visit',
    title: 'Preparing for a Clinic Visit: A Calm Checklist',
    category: 'Visiting a clinic',
    readTime: '3 min read',
    excerpt: 'A short list, your medication names, and your top three questions — small preparation, calmer appointment.',
    body: [
      'Appointments feel shorter than they are. Writing down your main concern in one sentence, plus the two or three questions you most want answered, helps the conversation stay focused on what matters to you.',
      'Bring a list of any medication you take, including doses if you know them, and note anything you have stopped recently. If you track readings at home — blood pressure, sleep, symptoms — bring the record rather than a summary from memory.',
      'It is also fine to say when something is unclear. Asking "could you explain that another way?" or "what should I watch for before the next visit?" is part of good care, not a burden on it.',
      'This is general guidance for getting organised, not medical advice. If you ever have urgent or worrying symptoms, seek urgent care through your local emergency services rather than waiting for a routine visit.',
    ],
  },
  {
    id: 'sleep-and-heart-health',
    title: 'Sleep and Heart Health: Why Rest Is Part of the Picture',
    category: 'Heart health',
    readTime: '4 min read',
    excerpt: 'Regular, sufficient sleep supports the same systems that keep your heart steady. Here is the gentle version of why.',
    body: [
      'Sleep is when blood pressure and heart rate naturally dip and recover. Consistently short or fragmented sleep is associated in research with higher cardiovascular strain over time, which is one reason clinicians ask about sleep as part of heart-health conversations.',
      'The helpful habits are unglamorous: a fairly regular wake time, daylight early in the day, a cooler and darker bedroom, and winding down screens before bed. Small, repeatable steps tend to beat dramatic overhauls.',
      'Loud snoring, witnessed pauses in breathing, or waking unrefreshed most mornings are worth mentioning at a clinic visit, because sleep apnoea is treatable and often missed.',
      'This article is general information only and is not a diagnosis or treatment plan. Persistent sleep problems deserve a conversation with a qualified clinician.',
    ],
  },
  {
    id: 'walking-more-gently',
    title: 'Walking More, Gently: Building Movement Into an Ordinary Week',
    category: 'Everyday wellbeing',
    readTime: '3 min read',
    excerpt: 'You do not need a new identity as "a fitness person". Ten-minute walks, anchored to habits you already have, add up.',
    body: [
      'Movement does not have to arrive as a gym membership. Short walks after meals, getting off transport one stop early, or a ten-minute loop while a call happens all count toward an active week.',
      'Anchoring helps: attach the walk to something that already happens daily, like breakfast or the end of work. A habit with a trigger survives busy weeks better than a habit that relies on motivation.',
      'Comfortable shoes and a route you actually like matter more than intensity. The best routine is the one still happening in three months.',
      'This is general wellbeing information. If exercise brings chest pain, severe breathlessness or dizziness, stop and seek medical advice promptly through appropriate local services.',
    ],
  },
  {
    id: 'questions-to-ask-about-results',
    title: 'Five Questions Worth Asking About Any Test Result',
    category: 'Visiting a clinic',
    readTime: '3 min read',
    excerpt: 'Results land better when you know what was measured, what the range means, and what happens next.',
    body: [
      'First: what exactly was measured, and what does it reflect in the body? Second: what is the reference range, and where does my result sit within it? Ranges are guides, not verdicts, and context changes their meaning.',
      'Third: could anything have skewed this result — timing, food, medication, illness? Fourth: does this need repeating, and if so, when? Many results are confirmed with a second measurement before any decision is made.',
      'Fifth, and most important: what happens next, and what — if anything — should I do differently before then? Leaving with a clear next step turns a number into a plan.',
      'This article is general information to support conversations with your clinician. It does not interpret your results; only a qualified professional who knows your history can do that.',
    ],
  },
  {
    id: 'stress-and-the-body',
    title: 'Stress and the Body: Noticing Signals Without Alarm',
    category: 'Everyday wellbeing',
    readTime: '4 min read',
    excerpt: 'A racing mind often comes with a racing pulse. Noticing the pattern is the first, calmest step.',
    body: [
      'Stress is a whole-body event: heart rate rises, breathing quickens, muscles tense, sleep thins. In short bursts that response is protective. When it never quite switches off, the wear shows up in energy, mood and concentration.',
      'Noticing is a skill. A brief daily note — sleep, workload, how the body felt — often reveals patterns that memory smooths over, and gives a clinician something concrete to work with.',
      'Downshifting tools are personal: slow breathing, daylight walks, regular meals, and protected rest all help some people. If stress feels unmanageable or persistent, that is a health concern in its own right and worth raising at a visit.',
      'This is general information only, not mental-health or medical advice. If you are struggling, please reach out to a qualified professional or local support service.',
    ],
  },
];

export const faqs = [
  {
    id: 'faq-demo',
    question: 'Is CARDIORA a real clinic?',
    answer:
      'No. CARDIORA is a portfolio frontend concept built to demonstrate premium healthcare web design and development. All doctor profiles, services and contact details on this page are clearly labelled sample/demo content.',
  },
  {
    id: 'faq-booking',
    question: 'Does the appointment form book a real appointment?',
    answer:
      'No. The form is a demo request only. It validates your input and saves the request in your own browser (localStorage) so you can see the success state. Nothing is sent anywhere, and no real booking is made.',
  },
  {
    id: 'faq-advice',
    question: 'Can I get medical advice from this website?',
    answer:
      'No. Articles here are general information only and are not medical advice, diagnosis or treatment. For personal health concerns, speak to a qualified clinician; for urgent symptoms, contact your local emergency services.',
  },
  {
    id: 'faq-data',
    question: 'What happens to the details I type into the form?',
    answer:
      'They stay in your browser. Demo requests are stored locally on your device so the success screen can show them, and you can clear them at any time from the appointment section. No data leaves your device.',
  },
  {
    id: 'faq-real-version',
    question: 'What would a real version of this site need?',
    answer:
      'A secure backend with authenticated booking, verified clinician profiles, privacy-compliant data handling, and clinical governance for content. The docs in this project outline that path honestly.',
  },
];

export const TIME_SLOTS = ['09:00', '09:45', '10:30', '11:15', '13:00', '13:45', '14:30', '15:15', '16:00'];

export const contact = {
  note: 'Sample contact details for this demo — not a real clinic.',
  email: 'hello@cardiora.example',
  phone: '+00 000 000 0000 (sample)',
  address: '1 Sample Street, Demo City (sample address)',
  hours: 'Mon–Fri, 09:00–17:00 (sample hours)',
};
