import { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('language');
    return saved || 'EN';
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  //   useEffect(() => {
  //   if (language === 'AR') {
  //     document.body.dir = 'rtl';
  //     document.body.classList.add('rtl-mode');
  //   } else {
  //     document.body.dir = 'ltr';
  //     document.body.classList.remove('rtl-mode');
  //   }
  // }, [language]);

  const translations = {
    EN: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      contact: 'Contact',
      welcome: 'Welcome to my portfolio',
      hero_title: "Hi, I'm",
      hero_desc : " I build modern, responsive and interactive web applications using React, Node.js, Express, MongoDB and WordPress."
    },
    // FR: {
    //   home: 'Accueil',
    //   about: 'À propos',
    //   skills: 'Compétences',
    //   projects: 'Projets',
    //   contact: 'Contact',
    //   welcome: 'Bienvenue dans mon portfolio',
    // }
     AR: {
    home: 'الرئيسية',
    about: 'من أنا',
    skills: 'المهارات',
    projects: 'المشاريع',
    contact: 'اتصل بي',
    welcome: 'مرحباً بك في موقعي',
    hero_title: "مرحباً، أنا",
    hero_desc: "أبني تطبيقات ويب حديثة، متجاوبة وتفاعلية باستخدام React و Node.js و Express و MongoDB و WordPress"
  }
  };

  const toggleTheme = () => {
    setDarkMode(prev => !prev);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'EN' ? 'AR' : 'EN');
  };

  return (
    <ThemeContext.Provider value={{
      darkMode,
      language,
      toggleTheme,
      toggleLanguage,
      t: translations[language]
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}