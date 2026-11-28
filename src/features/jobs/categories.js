// Job search paths and their curated sources, from the initial corridor
// research. Each source links to a place to search or get employment help;
// none is a claim that a particular vacancy or shift is currently open.
export const categories = [
  {
    key: "work-now",
    title: "Work now",
    summary:
      "Same-day or next-day income. Day labor, gigs, immediate-start roles.",
    intro:
      "Near-term work routes. Only the Mountain View Center has a confirmed walk-in process; none of these sources guarantees a placement or shift.",
    sources: [
      {
        name: "Day Worker Center of Mountain View",
        region: "Mountain View · serves Bay Area workers",
        detail:
          "Free in-person matching for same-day or next-day assignments. Arrive by 8:30 a.m.; call first. Work and hours vary daily.",
        url: "https://www.dayworkercentermv.org/en/for-workers",
        status: "Process confirmed · no job guaranteed",
      },
      {
        name: "San Francisco Day Labor Program",
        region: "San Francisco",
        detail:
          "Mission Action says to call to join. Intake schedule, fees, and current placements still need confirmation.",
        url: "https://www.missionaction.org/our-work/community-engagement-organizing/",
        status: "Call to verify",
      },
      {
        name: "Instawork · San Jose",
        region: "South Bay",
        detail:
          "Hourly shift marketplace. A worker account and screening are required; public pages do not confirm a shift is open.",
        url: "https://www.instawork.com/local-staffing/san-jose",
        status: "Shifts unverified",
      },
      {
        name: "Instawork · San Francisco",
        region: "San Francisco",
        detail:
          "Hourly shift marketplace. Check in the app for current shifts, onboarding, and payout terms.",
        url: "https://www.instawork.com/local-staffing/san-francisco",
        status: "Shifts unverified",
      },
      {
        name: "Qwick",
        region: "San Francisco · hospitality",
        detail:
          "Hospitality shifts require app signup and verification, which can take 2–3 business days. Not a guaranteed same-day option.",
        url: "https://www.qwick.com/browse-gigs/state/california/san-francisco/",
        status: "Setup delay · shifts unverified",
      },
      {
        name: "Indeed · San Jose",
        region: "South Bay",
        detail:
          "Broad hourly-job search. Nearby cities, duplicates, and stale posts appear; verify at the employer site.",
        url: "https://www.indeed.com/jobs?q=&l=San+Jose%2C+CA",
        status: "Check each posting",
      },
      {
        name: "Indeed · San Francisco",
        region: "San Francisco",
        detail:
          "Broad search with nearby-city results, including South San Francisco. Confirm location and freshness.",
        url: "https://www.indeed.com/jobs?q=&l=San+Francisco%2C+CA",
        status: "Check each posting",
      },
      {
        name: "Indeed · Oakland",
        region: "East Bay",
        detail:
          "Local hourly roles surfaced in research, but counts and duplicates are not verified vacancies.",
        url: "https://www.indeed.com/jobs?q=&l=Oakland%2C+CA",
        status: "Check each posting",
      },
      {
        name: "Craigslist gigs",
        region: "Bay Area",
        detail:
          "Open classifieds may include short-notice work, but current listings were not validated. Screen the employer, pay, and terms carefully.",
        url: "https://sfbay.craigslist.org/search/ggg",
        status: "Use extra caution",
      },
      {
        name: "Oakland Workers Collective",
        region: "Oakland",
        detail:
          "Day-labor matching is currently paused with no confirmed restart date. Do not travel expecting placement.",
        url: "https://oaklanddaylabor.com/",
        status: "Paused · do not rely on yet",
      },
    ],
  },
  {
    key: "full-time",
    title: "Full-time",
    summary:
      "Regular employment with benefits. Local employers, government, healthcare.",
    intro:
      "Direct employer and public-sector career pages. These are search destinations; review each role’s schedule, qualifications, and closing date.",
    sources: [
      {
        name: "City of San Jose Careers",
        region: "San Jose",
        detail:
          "Direct city recruitments with public browsing. Applications may require an account and supplemental questions.",
        url: "https://www.governmentjobs.com/careers/sanjoseca",
        status: "Direct employer",
      },
      {
        name: "San Francisco City Careers",
        region: "San Francisco",
        detail:
          "City and County openings with role details and deadlines; applications may continue in another system.",
        url: "https://careers.sf.gov/",
        status: "Direct employer",
      },
      {
        name: "City of Oakland Careers",
        region: "Oakland",
        detail:
          "Official city recruitment portal. Check the individual bulletin because search results can be incomplete.",
        url: "https://www.governmentjobs.com/careers/oaklandca",
        status: "Check live bulletin",
      },
      {
        name: "Stanford Health Care Careers",
        region: "Peninsula · South Bay",
        detail:
          "Healthcare, facilities, hospitality, and administrative job families. Apply through the official site.",
        url: "https://careers.stanfordhealthcare.org/us/en",
        status: "Direct employer",
      },
      {
        name: "Kaiser Permanente Careers",
        region: "Bay Area",
        detail:
          "Search by city and job family. Requirements vary widely; reviewed examples included specialized roles.",
        url: "https://www.kaiserpermanentejobs.org/search-jobs",
        status: "Check role fit",
      },
      {
        name: "UCSF Careers",
        region: "San Francisco · Oakland",
        detail:
          "Official roles include clinical and nonclinical job families. Check each posting for location and credentials.",
        url: "https://careers.ucsf.edu/",
        status: "Direct employer",
      },
      {
        name: "CalCareers",
        region: "Bay Area counties",
        detail:
          "California state jobs searchable by county. Some roles require exams and a CalCareer account.",
        url: "https://calcareers.ca.gov/CalHRPublic/Search/GeographicalJobSearch.aspx",
        status: "Exam may be required",
      },
      {
        name: "SFO Careers",
        region: "SFO · South San Francisco",
        detail:
          "Airport Commission jobs and separate airline, concession, and retail employers use different application routes.",
        url: "https://www.flysfo.com/about/careers",
        status: "Several employers",
      },
      {
        name: "BART Careers",
        region: "East Bay · San Francisco corridor",
        detail:
          "Public transit employer careers. Current openings were not confirmed in the initial search review.",
        url: "https://www.bart.gov/about/jobs",
        status: "Vacancies need recheck",
      },
      {
        name: "CalJOBS",
        region: "Bay Area wide",
        detail:
          "State job and training system. Guest access is available; an account unlocks more job-seeker tools.",
        url: "https://www.caljobs.ca.gov/",
        status: "Broad search · account for tools",
      },
    ],
  },
  {
    key: "part-time",
    title: "Part-time",
    summary:
      "Flexible hours. Retail, hospitality, campus jobs, evening/weekend shifts.",
    intro:
      "Start with sources that show schedules or hourly roles. Confirm the actual hours and whether the listing is still open.",
    sources: [
      {
        name: "SFO Business and Career Center Job Board",
        region: "SFO · South San Francisco",
        detail:
          "Airport-area employers list role, schedule, openings, location, and sometimes starting pay. Apply with the employer.",
        url: "https://www.flysfo.com/about/careers/business-and-career-center",
        status: "Schedule and pay shown on samples",
      },
      {
        name: "Indeed · San Jose",
        region: "South Bay",
        detail:
          "Search terms such as “part time” plus a city. Nearby-city leakage and duplicate posts need screening.",
        url: "https://www.indeed.com/jobs?q=part+time&l=San+Jose%2C+CA",
        status: "Aggregator · verify employer",
      },
      {
        name: "Indeed · San Francisco",
        region: "San Francisco",
        detail:
          "Broad part-time search; check commute location, posted date, and employer application.",
        url: "https://www.indeed.com/jobs?q=part+time&l=San+Francisco%2C+CA",
        status: "Aggregator · verify employer",
      },
      {
        name: "Indeed · Oakland",
        region: "East Bay",
        detail:
          "Broad local search; confirm the workplace is in Oakland or reachable by transit.",
        url: "https://www.indeed.com/jobs?q=part+time&l=Oakland%2C+CA",
        status: "Aggregator · verify employer",
      },
      {
        name: "Snagajob",
        region: "Bay Area search needs checking",
        detail:
          "Hourly-work search platform. Bay Area listing volume was not established in the initial review.",
        url: "https://www.snagajob.com/",
        status: "Local results unverified",
      },
      {
        name: "Instawork · San Jose",
        region: "South Bay",
        detail:
          "Hospitality and other flexible shifts through an app; current availability and onboarding need checking.",
        url: "https://www.instawork.com/local-staffing/san-jose",
        status: "App and screening required",
      },
      {
        name: "Instawork · San Francisco",
        region: "San Francisco",
        detail:
          "Flexible shift marketplace; check the app for actual openings and payout eligibility.",
        url: "https://www.instawork.com/local-staffing/san-francisco",
        status: "App and screening required",
      },
      {
        name: "Qwick · San Francisco",
        region: "San Francisco",
        detail:
          "Hospitality shifts. Verification can take 2–3 business days and live shifts are app-only.",
        url: "https://www.qwick.com/browse-gigs/state/california/san-francisco/",
        status: "Setup delay · shifts unverified",
      },
      {
        name: "SFO Careers",
        region: "SFO",
        detail:
          "Check airport commission roles and follow separate links for concession, retail, airline, and service employers.",
        url: "https://www.flysfo.com/about/careers",
        status: "Multiple hiring employers",
      },
      {
        name: "San Francisco JobsNOW!",
        region: "San Francisco · eligibility limited",
        detail:
          "Paid trainee placements and job-search support for qualifying SF residents receiving specified benefits.",
        url: "https://www.sfhsa.org/services/jobs/jobsnow/jobsnow-job-seekers",
        status: "Eligibility required",
      },
    ],
  },
  {
    key: "temporary",
    title: "Temporary",
    summary:
      "Contract, seasonal, project-based. Staffing agencies, temp-to-hire.",
    intro:
      "Staffing and shift sources can move quickly. Confirm who the employer is, assignment length, payroll, and any fees before accepting.",
    sources: [
      {
        name: "Robert Half · Bay Area",
        region: "South Bay · Peninsula · SF · East Bay",
        detail:
          "Regional offices and dated local roles, especially professional, administrative, and accounting assignments.",
        url: "https://www.roberthalf.com/us/en/locations/ca-san-francisco-bay-area",
        status: "Strongest staffing evidence",
      },
      {
        name: "Aerotek · San Jose",
        region: "San Jose · Bay Area",
        detail:
          "Local industrial and logistics search path. Confirm the assignment, pay, and contractor terms with the recruiter.",
        url: "https://www.aerotek.com/en/locations/united-states/california/san-jose",
        status: "Check current roles",
      },
      {
        name: "Randstad · San Jose",
        region: "South Bay",
        detail:
          "Local logistics and material-handling searches surfaced. Nearby cities can appear in results.",
        url: "https://www.randstadusa.com/jobs/california/san-jose/",
        status: "Check commute and contract",
      },
      {
        name: "Kelly Job Search",
        region: "Bay Area search by city or ZIP",
        detail:
          "Search portal supports location filtering. Local role mix and assignment terms need direct review.",
        url: "https://www.mykelly.com/find-jobs",
        status: "Local results need checking",
      },
      {
        name: "Adecco Job Search",
        region: "Search by city or keyword",
        detail:
          "Official site says candidates are not charged during recruitment. Confirm local role and recruiter identity.",
        url: "https://www.adecco.com/en-us/job-search",
        status: "Never pay to get hired",
      },
      {
        name: "AppleOne",
        region: "Bay Area",
        detail:
          "Staffing source included for comparison; official local job evidence was thin in our initial review.",
        url: "https://www.appleone.com/",
        status: "Local openings need checking",
      },
      {
        name: "Instawork · San Jose",
        region: "South Bay",
        detail:
          "Short shifts through the worker app; availability and onboarding are not visible on the public page.",
        url: "https://www.instawork.com/local-staffing/san-jose",
        status: "Shifts unverified",
      },
      {
        name: "Instawork · San Francisco",
        region: "San Francisco",
        detail:
          "Short shifts through the worker app; confirm cancellation and payout terms before accepting.",
        url: "https://www.instawork.com/local-staffing/san-francisco",
        status: "Shifts unverified",
      },
      {
        name: "Qwick",
        region: "San Francisco · hospitality",
        detail:
          "Hospitality gigs require verification and app access; signup may take several business days.",
        url: "https://www.qwick.com/professionals/",
        status: "Not immediate until approved",
      },
      {
        name: "Day Worker Center of Mountain View",
        region: "Mountain View · serves Bay Area workers",
        detail:
          "Free day-labor matching with a defined in-person process. Daily work is not guaranteed; call before traveling.",
        url: "https://www.dayworkercentermv.org/en/for-workers",
        status: "Process confirmed · no guarantee",
      },
    ],
  },
  {
    key: "skilled-trade",
    title: "Skilled / Trade",
    summary:
      "Technical, licensed, apprenticeship. Construction, IT, healthcare, manufacturing.",
    intro:
      "A mix of direct employers, apprenticeship search, and workforce pathways. Some programs have eligibility rules or paused intake.",
    sources: [
      {
        name: "California Registered Apprenticeship Search",
        region: "Statewide · filter locally",
        detail:
          "Search registered apprenticeship programs by occupation and area. Confirm current openings with each sponsor.",
        url: "https://www.dir.ca.gov/databases/das/aigstart.asp",
        status: "Pathway search · openings vary",
      },
      {
        name: "West Oakland Job Resource Center",
        region: "Oakland · construction and logistics",
        detail:
          "Specialized training and employer referrals, but weekly orientations are paused until Jan. 13, 2027; address also needs clarification.",
        url: "https://www.wojrc.org/",
        status: "Paused · address needs check",
      },
      {
        name: "Aerotek · San Jose",
        region: "South Bay",
        detail:
          "Industrial, manufacturing, and technical staffing searches. Confirm qualifications and assignment details.",
        url: "https://www.aerotek.com/en/locations/united-states/california/san-jose",
        status: "Staffing route",
      },
      {
        name: "BART Careers",
        region: "East Bay · SF corridor",
        detail:
          "Transit operations, maintenance, and technical careers. Recheck live vacancies and application deadlines.",
        url: "https://www.bart.gov/about/jobs",
        status: "Current vacancies unverified",
      },
      {
        name: "Port of Oakland Job Center",
        region: "Oakland",
        detail:
          "Separates Port jobs from tenant employers; each has its own application route and requirements.",
        url: "https://www.portofoakland.com/jobs/job-center",
        status: "Check employer and deadline",
      },
      {
        name: "City of Oakland Careers",
        region: "Oakland",
        detail:
          "Public-sector technical and trade recruitments appear on the city portal; check the actual bulletin.",
        url: "https://www.governmentjobs.com/careers/oaklandca",
        status: "Check live bulletin",
      },
      {
        name: "City of San Jose Careers",
        region: "San Jose",
        detail:
          "City roles can include maintenance, engineering, and skilled classifications; formal application may be required.",
        url: "https://www.governmentjobs.com/careers/sanjoseca",
        status: "Read role requirements",
      },
      {
        name: "City and County of San Francisco Careers",
        region: "San Francisco",
        detail:
          "Search public works, operations, and technical classifications; check exam and application steps.",
        url: "https://careers.sf.gov/",
        status: "Exam may be required",
      },
      {
        name: "Alameda County Workforce Development Board",
        region: "East Bay",
        detail:
          "Career coaching, training, and on-the-job training may be available after enrollment and eligibility review.",
        url: "https://acwdb.org/job-seekers/",
        status: "Eligibility / enrollment",
      },
      {
        name: "JobTrain",
        region: "Peninsula · includes San Jose intake",
        detail:
          "Training and placement support across several pathways; admission and funding depend on eligibility.",
        url: "https://jobtrainworks.org/",
        status: "Intake and eligibility required",
      },
    ],
  },
  {
    key: "just-need-work",
    title: "Just need work",
    summary:
      "No preference. Start with broad searches and local employment services.",
    intro:
      "A broad first pass across the corridor. Choose a city, then narrow by schedule, pay, commute, and experience.",
    sources: [
      {
        name: "Indeed · San Jose",
        region: "South Bay",
        detail:
          "Broad job search. Use a specific role or skill and check the employer’s own application page.",
        url: "https://www.indeed.com/jobs?l=San+Jose%2C+CA",
        status: "Broad · verify each result",
      },
      {
        name: "Indeed · San Francisco",
        region: "San Francisco",
        detail:
          "Broad search with neighboring cities mixed in. Check exact worksite and transit route.",
        url: "https://www.indeed.com/jobs?l=San+Francisco%2C+CA",
        status: "Broad · verify each result",
      },
      {
        name: "Indeed · Oakland",
        region: "East Bay",
        detail:
          "Broad search; research found local roles alongside high counts and repeats.",
        url: "https://www.indeed.com/jobs?l=Oakland%2C+CA",
        status: "Broad · verify each result",
      },
      {
        name: "CalJOBS",
        region: "Bay Area wide",
        detail:
          "State job search and workforce services, including training search and resume tools.",
        url: "https://www.caljobs.ca.gov/",
        status: "Free · account unlocks tools",
      },
      {
        name: "City of San Jose Careers",
        region: "San Jose",
        detail: "Direct public employer openings and application instructions.",
        url: "https://www.governmentjobs.com/careers/sanjoseca",
        status: "Direct employer",
      },
      {
        name: "San Francisco City Careers",
        region: "San Francisco",
        detail:
          "Direct city and county openings; review deadlines and role requirements.",
        url: "https://careers.sf.gov/",
        status: "Direct employer",
      },
      {
        name: "City of Oakland Careers",
        region: "Oakland",
        detail:
          "Direct city openings. Recheck individual bulletins for active status.",
        url: "https://www.governmentjobs.com/careers/oaklandca",
        status: "Direct employer · verify",
      },
      {
        name: "SFO Business and Career Center",
        region: "SFO · South San Francisco",
        detail:
          "Public airport-area job board and career support; employers handle applications directly.",
        url: "https://www.flysfo.com/about/careers/business-and-career-center",
        status: "Local roles · check dates",
      },
      {
        name: "work2future",
        region: "San Jose area",
        detail:
          "No-cost public career support, appointments, coaching, workshops, and training pathways.",
        url: "https://www.work2future.org/",
        status: "Service intake may apply",
      },
      {
        name: "NOVAworks",
        region: "Peninsula · north Santa Clara County",
        detail:
          "No-cost career services and workshops. Its Santa Clara service area does not include San Jose proper.",
        url: "https://novaworks.org/career-seekers/",
        status: "Check city eligibility",
      },
    ],
  },
];
