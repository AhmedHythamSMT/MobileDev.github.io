export const profile = {
  name: "Ahmed Hytham",
  role: "Flutter Developer",
  email: "ahmedhytham2121@gmail.com",
  phone: "01008233522",
  bio: "Hello, I'm Ahmed Hytham. Dedicated aspirant with proven experience building scalable Flutter applications. Proficient in cross-platform mobile development, cloud integrations, with a strong commitment to writing clean, high-performance code for real-world solutions.",
}

export const nav = [
  { label: "My Work", href: "#my-work" },
  { label: "Work Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "About Me", href: "#about" },
]

export const education = {
  school: "New Cairo Technological University",
  period: "Software Engineer 2021 - 2025",
  degree: "Bachelor of Information and Communication Technology",
}

export const experience = [
  {
    title: "Personal Job",
    detail: "Hardware/Software Support",
  },
  {
    title: "Ithraa' AL-Dammam Real Estate",
    detail: "Flutter Developer (2025)",
  },
]

export const skills = [
  "Problem Solving",
  "Dart/Flutter",
  "State Management (Bloc/Cubit)",
  "Design Patterns | Clean Architecture (MVVM & MVP)",
  "FCM | Local Notifications",
  "Dio | Restful APIs",
  "Payments",
  "Agile",
]

export const tools = ["Git/GitHub", "Firebase", "Visual Studio Code", "Android Studio", "Postman"]

export type ProjectShot = {
  image: string
  caption: string
}

export type Project = {
  name: string
  platforms: string
  shots: ProjectShot[]
}

export const projects: Project[] = [
  {
    name: "Ithraa' AL-Dammam",
    platforms: "iOS & Android",
    shots: [
      { image: "/ithraa-1.png", caption: "Complex UI" },
      { image: "/ithraa-2.png", caption: "FCM" },
      { image: "/ithraa-3.png", caption: "Payments" },
    ],
  },
  {
    name: "MedCare",
    platforms: "Flutter",
    shots: [
      { image: "/medcare-1.png", caption: "Local Notifications" },
      { image: "/medcare-2.png", caption: "State Management" },
      { image: "/medcare-3.png", caption: "Firebase Auth" },
    ],
  },
]
