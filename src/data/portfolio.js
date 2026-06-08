export const profile = {
  name: 'Qandil Tariq',
  title: 'Senior Android Engineer',
  subtitle: 'Kotlin | Jetpack Compose | KMP | Mobile Architecture | AI-Enabled Mobile Apps',
  location: 'Glasgow, United Kingdom',
  email: 'qandil.tariq11@gmail.com',
  phone: '+44 7823 666419',
  linkedin: 'https://www.linkedin.com/in/qandil-tariq-11a01737/',
  // Update this URL after adding the final PDF CV to the public folder.
  cvUrl: '/Qandil-Tariq-CV.txt',
  // Add your GitHub profile or project portfolio URL here.
  github: 'https://github.com/',
};

export const skills = [
  {
    group: 'Mobile Development',
    items: ['Kotlin', 'Java', 'Android SDK', 'Jetpack Compose', 'XML', 'Swift basics', 'Flutter basics', 'React Native basics'],
  },
  {
    group: 'Architecture',
    items: ['MVVM', 'MVP', 'Clean Architecture', 'SOLID', 'TDD', 'StateFlow', 'Coroutines', 'Flow', 'Room', 'Retrofit'],
  },
  {
    group: 'Cloud and Backend',
    items: ['Firebase', 'Firestore', 'Firebase Analytics', 'Crashlytics', 'Google Cloud', 'REST APIs', 'Flask', 'MySQL', 'MongoDB'],
  },
  {
    group: 'AI and Data',
    items: ['Python', 'Machine Learning', 'ML Kit', 'OCR', 'TensorFlow basics', 'PyTorch basics', 'Big Data', 'Kafka', 'Kubernetes'],
  },
  {
    group: 'Tools',
    items: ['GitHub', 'Jenkins', 'GitHub Actions', 'Jira', 'Confluence', 'Postman', 'Gradle', 'Android Studio', 'Splunk'],
  },
];

export const experiences = [
  {
    company: 'Netsol',
    role: 'Android Lead',
    period: 'Jan 2018 to Present',
    location: 'Remote',
    description:
      'Led development of enterprise-grade Android applications for financial services and automotive leasing clients. Built apps using Kotlin, Jetpack Compose, MVVM, Coroutines and Clean Architecture. Migrated legacy Java apps to Kotlin, established CI/CD pipelines, integrated Firebase Analytics and Crashlytics, implemented KMP modules, optimised performance, and mentored developers.',
  },
  {
    company: 'Caremerge',
    role: 'Senior Software Engineer',
    period: 'Sep 2016 to Dec 2018',
    location: 'Lahore, Pakistan',
    description:
      'Developed healthcare Android applications for patient engagement and care documentation. Integrated REST APIs with Retrofit, contributed to Swift testing, delivered Android apps from scratch, performed code reviews, and worked with healthcare data compliance requirements.',
  },
  {
    company: 'Confiz',
    role: 'Senior Software Engineer',
    period: 'Mar 2014 to Sep 2016',
    location: 'Lahore, Pakistan',
    description:
      'Built Android applications for retail, e-commerce and financial services clients. Worked on CI/CD, reusable Android libraries, SOLID principles, TDD, Gradle and Maven.',
  },
  {
    company: 'Geniteam',
    role: 'Software Engineer',
    period: 'Oct 2011 to Mar 2014',
    location: 'Lahore, Pakistan',
    description:
      'Developed Android games, multilingual applications, and reusable base architectures for frontend applications.',
  },
];

export const projects = [
  {
    title: 'Android Heart Rate Monitoring App',
    description:
      'Academic MSc project for real-time Android health monitoring with dashboards, trends, thresholds, alerts, and privacy-aware cloud data storage.',
    stack: ['Kotlin', 'Jetpack Compose', 'Python APIs', 'Firebase Auth', 'Google Cloud Firestore'],
  },
  {
    title: 'KMP Connectivity Monitor',
    description:
      'Kotlin Multiplatform library emitting network connectivity status across Android and iOS using StateFlow and platform-specific APIs.',
    stack: ['Kotlin Multiplatform', 'StateFlow', 'Android', 'iOS'],
  },
  {
    title: 'OCR UK Letter Scanning App',
    description:
      'Kotlin and ML Kit OCR application for scanning official UK letters and extracting structured information through OCR pipelines and backend integration.',
    stack: ['Kotlin', 'ML Kit', 'OCR', 'Backend APIs'],
  },
  {
    title: 'Android OTO',
    description: 'Financial Android application for the Indonesian banking system at Netsol.',
    stack: ['Android', 'Kotlin', 'Finance', 'Enterprise Mobility'],
  },
  {
    title: 'Caremerge Android App',
    description: 'Healthcare documentation and patient engagement platform for LTPAC and senior living care providers.',
    stack: ['Android', 'Healthcare', 'Retrofit', 'REST APIs'],
  },
  {
    title: 'PakWheels Android App',
    description: "Pakistan's leading auto portal Android app, including features for listings, payments, and notifications.",
    stack: ['Android', 'E-commerce', 'Payments', 'Notifications'],
  },
  {
    title: 'Savaree',
    description: 'Early ride-hailing Android app with driver-rider matching, maps, and payment features.',
    stack: ['Android', 'Maps', 'Payments', 'Mobility'],
  },
];

export const education = [
  {
    degree: 'MSc Big Data Technologies',
    institution: 'Glasgow Caledonian University, UK',
    year: '2025',
    focus: 'AI, Data Science, Google Cloud, Kubernetes, Python, Big Data Systems',
  },
  {
    degree: 'MSc Information Technologies',
    institution: 'University of the Punjab, Pakistan',
    year: '2011',
    focus: 'Programming, Software Development, Data Structures and Algorithms',
  },
];
