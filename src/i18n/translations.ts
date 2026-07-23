
export type Language = 'en' | 'ta' | 'si';

export interface LanguageMeta {
  code: Language;
  label: string;
  short: string;
}

export const LANGUAGES: LanguageMeta[] = [
{ code: 'en', label: 'English', short: 'EN' },
{ code: 'ta', label: 'தமிழ்', short: 'TA' },
{ code: 'si', label: 'සිංහල', short: 'SI' }];


export interface Translation {
  nav: {
    about: string;
    education: string;
    skills: string;
    experience: string;
    achievements: string;
    contact: string;
  };
  hero: {
    greeting: string;
    name: string;
    title: string;
    intro: string;
    downloadCv: string;
    contactMe: string;
  };
  about: {
    heading: string;
    body: string;
    goalHeading: string;
    goal: string;
    strengthsHeading: string;
    strengths: string[];
  };
  education: {
    heading: string;
    subtitle: string;
    items: {degree: string;institution: string;meta: string;note?: string;}[];
  };
  skills: {
    heading: string;
    subtitle: string;
    techHeading: string;
    langHeading: string;
    languages: {name: string;level: string;}[];
    certHeading: string;
    certificates: string[];
  };
  experience: {
    heading: string;
    subtitle: string;
    items: {role: string;org: string;period: string;desc: string;}[];
  };
  achievements: {
    heading: string;
    subtitle: string;
    achievementsHeading: string;
    achievementsList: string[];
    competitionsHeading: string;
    competitionsList: string[];
    awardsHeading: string;
    awardsList: string[];
  };
  contact: {
    heading: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    cta: string;
  };
  footer: {
    tagline: string;
    rights: string;
  };
}

export const translations: Record<Language, Translation> = {
  en: {
    nav: {
      about: 'About',
      education: 'Education',
      skills: 'Skills',
      experience: 'Experience',
      achievements: 'Achievements',
      contact: 'Contact'
    },
    hero: {
      greeting: 'Hello, I am',
      name: 'Yogarasa Thushyanthini',
      title: 'Software Engineering Student',
      intro:
      'Undergraduate passionate about Software Engineering, Data Science, and Machine Learning — building real-world solutions through code.',
      downloadCv: 'Download CV',
      contactMe: 'Contact Me'
    },
    about: {
      heading: 'About Me',
      body: 'Motivated and enthusiastic undergraduate with a strong interest in Software Engineering, Data Science, and Machine Learning. Passionate about learning new technologies and solving real-world problems through programming. A quick learner with good teamwork and communication skills, committed to continuous improvement and professional growth.',
      goalHeading: 'Career Goal',
      goal: 'To build a successful career in Software Engineering and Data Science by continuously improving my technical skills, contributing to innovative projects, and creating solutions that have a positive impact.',
      strengthsHeading: 'Core Strengths',
      strengths: [
      'Quick Learner',
      'Strong Problem-Solving Skills',
      'Team Player',
      'Self-Motivated',
      'Good Time Management',
      'Adaptable and Eager to Learn']

    },
    education: {
      heading: 'Education',
      subtitle: 'My academic journey',
      items: [
      {
        degree: 'BSc (Hons) in Computer Science',
        institution: 'Eastern University, Sri Lanka',
        meta: '2023 – Present',
        note: 'Expected Graduation: 2028'
      },
      {
        degree: 'G.C.E. Advanced Level (A/L) — Science Stream',
        institution: "St. Cecilia's Girls' National School",
        meta: '2021'
      },
      {
        degree: 'G.C.E. Ordinary Level (O/L)',
        institution: "St. Cecilia's Girls' National School",
        meta: '2017'
      }]

    },
    skills: {
      heading: 'Skills & Expertise',
      subtitle: 'Technologies and languages I work with',
      techHeading: 'Technical Skills',
      langHeading: 'Languages',
      languages: [
      { name: 'Tamil', level: 'Native' },
      { name: 'English', level: 'Professional' },
      { name: 'Sinhala', level: 'Fluent' }],

      certHeading: 'Certificates',
      certificates: ['Web Development', 'Diploma in HRM']
    },
    experience: {
      heading: 'Experience',
      subtitle: 'Where I have applied my skills',
      items: [
      {
        role: 'Teacher',
        org: 'Teaching Experience',
        period: '5 Years',
        desc: 'Five years of teaching experience, developing strong communication, mentoring, and time-management skills.'
      },
      {
        role: 'Backend Developer Intern',
        org: 'Internship',
        period: '6 Months',
        desc: 'Worked as a backend developer for six months, building and maintaining server-side application logic.'
      }]

    },
    achievements: {
      heading: 'Achievements & Awards',
      subtitle: 'Recognition and milestones',
      achievementsHeading: 'Achievements',
      achievementsList: ['Australian Chemistry Quiz — High Distinction'],
      competitionsHeading: 'Competitions',
      competitionsList: [
      'Participated in physical training at Zonal, Provincial and National competitions over 4 years'],

      awardsHeading: 'Awards',
      awardsList: ['Winner in physical training — Zonal & Provincial level for 4 years']
    },
    contact: {
      heading: 'Get In Touch',
      subtitle: "Let's connect and build something great together",
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      cta: 'Send a Message'
    },
    footer: {
      tagline: 'Software Engineering Student · Data & Machine Learning Enthusiast',
      rights: 'All rights reserved.'
    }
  },

  ta: {
    nav: {
      about: 'என்னைப் பற்றி',
      education: 'கல்வி',
      skills: 'திறன்கள்',
      experience: 'அனுபவம்',
      achievements: 'சாதனைகள்',
      contact: 'தொடர்பு'
    },
    hero: {
      greeting: 'வணக்கம், நான்',
      name: 'யோகராசா துஷ்யந்தினி',
      title: 'மென்பொருள் பொறியியல் மாணவி',
      intro:
      'மென்பொருள் பொறியியல், தரவு அறிவியல் மற்றும் இயந்திர கற்றலில் ஆர்வமுள்ள பட்டதாரி — நிரலாக்கத்தின் மூலம் நிஜ உலக தீர்வுகளை உருவாக்குகிறேன்.',
      downloadCv: 'CV பதிவிறக்கம்',
      contactMe: 'என்னைத் தொடர்பு கொள்ளுங்கள்'
    },
    about: {
      heading: 'என்னைப் பற்றி',
      body: 'மென்பொருள் பொறியியல், தரவு அறிவியல் மற்றும் இயந்திர கற்றலில் வலுவான ஆர்வம் கொண்ட ஊக்கமும் உற்சாகமும் மிக்க பட்டதாரி. புதிய தொழில்நுட்பங்களைக் கற்றுக்கொள்வதிலும், நிரலாக்கத்தின் மூலம் நிஜ உலகப் பிரச்சினைகளைத் தீர்ப்பதிலும் ஆர்வம். நல்ல குழுப்பணி மற்றும் தொடர்பாடல் திறன்களுடன் விரைவாகக் கற்பவர், தொடர்ந்த முன்னேற்றத்திற்கும் தொழில்முறை வளர்ச்சிக்கும் அர்ப்பணிப்புடன் உள்ளேன்.',
      goalHeading: 'தொழில் இலக்கு',
      goal: 'எனது தொழில்நுட்பத் திறன்களைத் தொடர்ந்து மேம்படுத்தி, புதுமையான திட்டங்களுக்குப் பங்களித்து, நேர்மறையான தாக்கத்தை ஏற்படுத்தும் தீர்வுகளை உருவாக்குவதன் மூலம் மென்பொருள் பொறியியல் மற்றும் தரவு அறிவியலில் வெற்றிகரமான வாழ்க்கையை உருவாக்குவது.',
      strengthsHeading: 'முக்கிய பலங்கள்',
      strengths: [
      'விரைவாகக் கற்பவர்',
      'வலுவான சிக்கல் தீர்க்கும் திறன்',
      'குழு வீரர்',
      'சுய ஊக்கம்',
      'நல்ல நேர மேலாண்மை',
      'மாற்றத்திற்கு ஏற்றவர் மற்றும் கற்க ஆர்வம்']

    },
    education: {
      heading: 'கல்வி',
      subtitle: 'எனது கல்விப் பயணம்',
      items: [
      {
        degree: 'கணினி அறிவியலில் BSc (சிறப்பு)',
        institution: 'கிழக்குப் பல்கலைக்கழகம், இலங்கை',
        meta: '2023 – தற்போது',
        note: 'எதிர்பார்க்கப்படும் பட்டமளிப்பு: 2028'
      },
      {
        degree: 'உயர்தரம் (A/L) — விஞ்ஞானப் பிரிவு',
        institution: 'புனித செசிலியா பெண்கள் தேசியப் பாடசாலை',
        meta: '2021'
      },
      {
        degree: 'சாதாரண தரம் (O/L)',
        institution: 'புனித செசிலியா பெண்கள் தேசியப் பாடசாலை',
        meta: '2017'
      }]

    },
    skills: {
      heading: 'திறன்கள் & நிபுணத்துவம்',
      subtitle: 'நான் பயன்படுத்தும் தொழில்நுட்பங்கள் மற்றும் மொழிகள்',
      techHeading: 'தொழில்நுட்பத் திறன்கள்',
      langHeading: 'மொழிகள்',
      languages: [
      { name: 'தமிழ்', level: 'தாய்மொழி' },
      { name: 'ஆங்கிலம்', level: 'தொழில்முறை' },
      { name: 'சிங்களம்', level: 'சரளமாக' }],

      certHeading: 'சான்றிதழ்கள்',
      certificates: ['வலை மேம்பாடு', 'HRM டிப்ளோமா']
    },
    experience: {
      heading: 'அனுபவம்',
      subtitle: 'எனது திறன்களைப் பயன்படுத்திய இடங்கள்',
      items: [
      {
        role: 'ஆசிரியை',
        org: 'கற்பித்தல் அனுபவம்',
        period: '5 ஆண்டுகள்',
        desc: 'ஐந்து ஆண்டுகள் கற்பித்தல் அனுபவம், வலுவான தொடர்பாடல், வழிகாட்டல் மற்றும் நேர மேலாண்மை திறன்களை வளர்த்தது.'
      },
      {
        role: 'பின்புற உருவாக்குநர் பயிற்சி',
        org: 'உள்பயிற்சி',
        period: '6 மாதங்கள்',
        desc: 'ஆறு மாதங்கள் பின்புற உருவாக்குநராகப் பணியாற்றி, சேவையக பயன்பாட்டு தர்க்கத்தை உருவாக்கி பராமரித்தேன்.'
      }]

    },
    achievements: {
      heading: 'சாதனைகள் & விருதுகள்',
      subtitle: 'அங்கீகாரம் மற்றும் மைல்கற்கள்',
      achievementsHeading: 'சாதனைகள்',
      achievementsList: ['ஆஸ்திரேலிய வேதியியல் வினாடி வினா — உயர் சிறப்பு'],
      competitionsHeading: 'போட்டிகள்',
      competitionsList: [
      '4 ஆண்டுகளாக மண்டல, மாகாண மற்றும் தேசியப் போட்டிகளில் உடற்பயிற்சியில் பங்கேற்பு'],

      awardsHeading: 'விருதுகள்',
      awardsList: ['உடற்பயிற்சியில் வெற்றியாளர் — 4 ஆண்டுகளாக மண்டல & மாகாண மட்டத்தில்']
    },
    contact: {
      heading: 'தொடர்பு கொள்ளுங்கள்',
      subtitle: 'இணைந்து சிறந்த ஒன்றை உருவாக்குவோம்',
      emailLabel: 'மின்னஞ்சல்',
      phoneLabel: 'தொலைபேசி',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      cta: 'செய்தி அனுப்புங்கள்'
    },
    footer: {
      tagline: 'மென்பொருள் பொறியியல் மாணவி · தரவு & இயந்திர கற்றல் ஆர்வலர்',
      rights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
    }
  },

  si: {
    nav: {
      about: 'මා ගැන',
      education: 'අධ්‍යාපනය',
      skills: 'කුසලතා',
      experience: 'අත්දැකීම්',
      achievements: 'ජයග්‍රහණ',
      contact: 'සම්බන්ධ වන්න'
    },
    hero: {
      greeting: 'ආයුබෝවන්, මම',
      name: 'යෝගරාසා තුෂ්‍යන්තිනී',
      title: 'මෘදුකාංග ඉංජිනේරුශිෂ්‍යාව',
      intro:
      'මෘදුකාංග ඉංජිනේරු, දත්ත විද්‍යාව සහ යන්ත්‍ර ඉගෙනීම කෙරෙහි ඇල්මක් ඇති උපාධි අපේක්ෂිකාවක් — කේතකරණය හරහා සැබෑ ලෝක විසඳුම් නිර්මාණය කරමි.',
      downloadCv: 'CV බාගන්න',
      contactMe: 'මා අමතන්න'
    },
    about: {
      heading: 'මා ගැන',
      body: 'මෘදුකාංග ඉංජිනේරු, දත්ත විද්‍යාව සහ යන්ත්‍ර ඉගෙනීම කෙරෙහි දැඩි උනන්දුවක් ඇති අභිප්‍රේරිත හා උද්‍යෝගිමත් උපාධි අපේක්ෂිකාවක්. නව තාක්ෂණයන් ඉගෙනීම සහ කේතකරණය හරහා සැබෑ ලෝක ගැටලු විසඳීම කෙරෙහි ඇල්මක් ඇත. හොඳ කණ්ඩායම් වැඩ සහ සන්නිවේදන කුසලතා සහිත ඉක්මන් ඉගෙනුම්කරුවෙක්, අඛණ්ඩ දියුණුව සහ වෘත්තීය වර්ධනය සඳහා කැපවී සිටිමි.',
      goalHeading: 'වෘත්තීය ඉලක්කය',
      goal: 'මගේ තාක්ෂණික කුසලතා අඛණ්ඩව වැඩිදියුණු කරමින්, නව්‍ය ව්‍යාපෘතිවලට දායක වෙමින්, ධනාත්මක බලපෑමක් ඇති කරන විසඳුම් නිර්මාණය කරමින් මෘදුකාංග ඉංජිනේරු සහ දත්ත විද්‍යාව තුළ සාර්ථක වෘත්තියක් ගොඩනැගීම.',
      strengthsHeading: 'ප්‍රධාන ශක්තීන්',
      strengths: [
      'ඉක්මන් ඉගෙනුම්කරු',
      'ශක්තිමත් ගැටලු විසඳීමේ හැකියාව',
      'කණ්ඩායම් ක්‍රීඩකයෙක්',
      'ස්වයං-අභිප්‍රේරිත',
      'හොඳ කාල කළමනාකරණය',
      'අනුවර්තනය හා ඉගෙනීමට උනන්දු']

    },
    education: {
      heading: 'අධ්‍යාපනය',
      subtitle: 'මගේ අධ්‍යාපනික ගමන',
      items: [
      {
        degree: 'පරිගණක විද්‍යාව පිළිබඳ BSc (ගෞරව)',
        institution: 'නැගෙනහිර විශ්වවිද්‍යාලය, ශ්‍රී ලංකා',
        meta: '2023 – වර්තමානය',
        note: 'අපේක්ෂිත උපාධි ප්‍රදානය: 2028'
      },
      {
        degree: 'උසස් පෙළ (A/L) — විද්‍යා අංශය',
        institution: 'ශාන්ත සිසිලියා බාලිකා ජාතික පාසල',
        meta: '2021'
      },
      {
        degree: 'සාමාන්‍ය පෙළ (O/L)',
        institution: 'ශාන්ත සිසිලියා බාලිකා ජාතික පාසල',
        meta: '2017'
      }]

    },
    skills: {
      heading: 'කුසලතා සහ ප්‍රවීණතාව',
      subtitle: 'මම භාවිතා කරන තාක්ෂණයන් සහ භාෂා',
      techHeading: 'තාක්ෂණික කුසලතා',
      langHeading: 'භාෂා',
      languages: [
      { name: 'දෙමළ', level: 'මව් භාෂාව' },
      { name: 'ඉංග්‍රීසි', level: 'වෘත්තීය' },
      { name: 'සිංහල', level: 'චතුර' }],

      certHeading: 'සහතික',
      certificates: ['වෙබ් සංවර්ධනය', 'HRM ඩිප්ලෝමාව']
    },
    experience: {
      heading: 'අත්දැකීම්',
      subtitle: 'මම මගේ කුසලතා යෙදූ තැන්',
      items: [
      {
        role: 'ගුරුවරිය',
        org: 'ඉගැන්වීමේ අත්දැකීම',
        period: 'වසර 5',
        desc: 'වසර පහක ඉගැන්වීමේ අත්දැකීම, ශක්තිමත් සන්නිවේදන, උපදේශන සහ කාල කළමනාකරණ කුසලතා වර්ධනය කළේය.'
      },
      {
        role: 'පසුබිම් සංවර්ධක ආධුනික',
        org: 'ආධුනිකත්වය',
        period: 'මාස 6',
        desc: 'මාස හයක් පසුබිම් සංවර්ධකයෙකු ලෙස සේවය කරමින්, සේවාදායක යෙදුම් තර්කනය ගොඩනගා නඩත්තු කළෙමි.'
      }]

    },
    achievements: {
      heading: 'ජයග්‍රහණ සහ සම්මාන',
      subtitle: 'පිළිගැනීම් සහ සන්ධිස්ථාන',
      achievementsHeading: 'ජයග්‍රහණ',
      achievementsList: ['ඕස්ට්‍රේලියානු රසායන විද්‍යා ප්‍රශ්නාවලිය — උසස් සම්මානය'],
      competitionsHeading: 'තරඟ',
      competitionsList: [
      'වසර 4ක් තිස්සේ කලාපීය, පළාත් සහ ජාතික තරඟවල ශාරීරික පුහුණුවට සහභාගී විය'],

      awardsHeading: 'සම්මාන',
      awardsList: ['ශාරීරික පුහුණුවේ ජයග්‍රාහක — වසර 4ක් කලාපීය සහ පළාත් මට්ටමින්']
    },
    contact: {
      heading: 'සම්බන්ධ වන්න',
      subtitle: 'සම්බන්ධ වී විශිෂ්ට දෙයක් ගොඩනගමු',
      emailLabel: 'විද්‍යුත් තැපෑල',
      phoneLabel: 'දුරකථනය',
      githubLabel: 'GitHub',
      linkedinLabel: 'LinkedIn',
      cta: 'පණිවිඩයක් යවන්න'
    },
    footer: {
      tagline: 'මෘදුකාංග ඉංජිනේරු ශිෂ්‍යාව · දත්ත සහ යන්ත්‍ර ඉගෙනුම් ලෝලියෙක්',
      rights: 'සියලුම හිමිකම් ඇවිරිණි.'
    }
  }
};