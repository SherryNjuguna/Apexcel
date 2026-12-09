// All Impact-page content lives here. Adding an event = adding one object.
// Any field left empty ("" or null) is simply hidden on the page.

export const events = [
  {
    slug: "soft-skills-session",
    title: "From Class to Career",
    summary:
      "Soft skills for a quality professional and a better workplace: a full-day session for recent graduates, soon-to-be graduates and final-year students.",
    date: "13 November 2026",
    time: "9:00 AM \u2013 4:00 PM",
    venue: "Close the Gap Hub",
    organizer: "Apexcel Ventures",
    partner: "Close the Gap",
    participants: null, // e.g. 40               <- fill in
    cover: "/impact/soft-skills/cover.jpg",
    coverMobile: "/impact/soft-skills/cover-m.jpg",
    coverAlt: "A participant asks a question during the From Class to Career session",
    coverPosition: "45% 40%",
   
    video: null,

    intro: [
      "On 13 November 2026, Apexcel Ventures, in partnership with Close the Gap, hosted From Class to Career at Close the Gap Hub: a full-day session on the soft skills that turn a degree into a career, open to recent graduates, soon-to-be graduates and final-year students.",
      "The central question was a practical one: what do employers look for beyond the CV? Facilitators and participants worked through communication, adaptability, emotional intelligence, critical thinking, empathy and leadership, and looked at why these human skills matter even more as AI takes over more technical work.",
    ],

    covered: [
      {
        title: "Communication and telling your story",
        text: "Participants practised presenting themselves clearly, because opportunities often go to the people who can explain their value.",
      },
      {
        title: "Adaptability and lifelong learning",
        text: "The session stressed being ready for change and staying curious: once you stop learning, you stop growing.",
      },
      {
        title: "Emotional intelligence",
        text: "A facilitated talk broke it into practical steps: knowing what you feel, understanding why, managing how you respond, considering how others feel, and relating constructively even when things get difficult. It does not mean you never get angry. It means handling your emotions and communicating them well.",
      },
      {
        title: "Soft skills in the age of AI",
        text: "A real-world case study followed one app build, with a co-founder and AI writing the code, and asked which parts stayed human: collaboration, adaptability, critical thinking, communication, empathy and leadership.",
      },
    ],

    // Get each attendee's OK before publishing.
    quotes: [
      {
        text: "My take-home from this event is to take note of communication skills, because communication puts you in the rooms and gets you into opportunities.",
        who: "Attendee",
      },
      {
        text: "We have been told the importance of being adaptable and being ready for anything, and also that if you stop learning, you are finished.",
        who: "Attendee",
      },
      {
        text: "What we learned about soft skills were things I did not know I needed. I thought I was a good communicator and really good at adaptability, and this opened my eyes to the big world of what soft skills entail.",
        who: "Attendee",
      },
    ],

    thanks:
      "Apexcel Ventures thanks Close the Gap Hub for the partnership and for hosting, our facilitators for sharing their time and experience, and every participant who showed up ready to learn.",

    gallery: [
    {
        "src": "/impact/soft-skills/g-01.jpg",
        "thumb": "/impact/soft-skills/g-01-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Apexcel facilitators and participants gathered for a group photo after the session"
    },
    {
        "src": "/impact/soft-skills/g-02.jpg",
        "thumb": "/impact/soft-skills/g-02-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Facilitator presenting to seated participants during the session"
    },
    {
        "src": "/impact/soft-skills/g-03.jpg",
        "thumb": "/impact/soft-skills/g-03-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Facilitator presenting a case study on six human skills in the age of AI"
    },
    {
        "src": "/impact/soft-skills/g-04.jpg",
        "thumb": "/impact/soft-skills/g-04-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Facilitator explaining emotional intelligence to the group"
    },
    {
        "src": "/impact/soft-skills/g-05.jpg",
        "thumb": "/impact/soft-skills/g-05-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Participant asking a question on the microphone while others take notes"
    },
    {
        "src": "/impact/soft-skills/g-06.jpg",
        "thumb": "/impact/soft-skills/g-06-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Participants listening attentively during the session"
    },
    {
        "src": "/impact/soft-skills/g-07.jpg",
        "thumb": "/impact/soft-skills/g-07-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Two participants chatting and smiling during the session"
    },
    {
        "src": "/impact/soft-skills/g-08.jpg",
        "thumb": "/impact/soft-skills/g-08-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Facilitator gesturing while speaking to the audience"
    },
    {
        "src": "/impact/soft-skills/g-09.jpg",
        "thumb": "/impact/soft-skills/g-09-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Facilitator speaking with expressive gestures while a participant listens"
    },
    {
        "src": "/impact/soft-skills/g-10.jpg",
        "thumb": "/impact/soft-skills/g-10-t.jpg",
        "width": 675,
        "height": 900,
        "alt": "Facilitator holding a feedback form and looking out at participants"
    },
    {
        "src": "/impact/soft-skills/g-11.jpg",
        "thumb": "/impact/soft-skills/g-11-t.jpg",
        "width": 675,
        "height": 900,
        "alt": "Participant sharing her thoughts with the group on the microphone"
    },
    {
        "src": "/impact/soft-skills/g-12.jpg",
        "thumb": "/impact/soft-skills/g-12-t.jpg",
        "width": 900,
        "height": 600,
        "alt": "Participant listening closely as others around her take notes"
    }
],
  },
];

export const getEvent = (slug) => events.find((e) => e.slug === slug);
