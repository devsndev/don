type Translation = {
  hero: {
    subtitle: string;
    banner: string;
    floatingButton: string;
    welcome: string;
    donate: string;
    website: string;
  };
  about: {
    title: string;
    description: string[];
  };
  campaign: {
    title: string;
    about: {
      title: string;
      content: string[];
    };
  };
  progress: {
    goal: string;
    update: string;
    raised: string;
    stats: {
      spaces: string;
      spacesDesc: string;
      children: string;
      childrenDesc: string;
      months: string;
      monthsDesc: string;
      target: string;
      targetDesc: string;
    };
    credits: {
      images: string;
      director: string;
      editing: string;
    };
  };
  funding: {
    title: string;
    description: string;
    exceed: {
      title: string;
      content: string;
    };
    notMet: {
      title: string;
      content: string;
    };
    taxInfo: string;
    conclusion: string;
  };
  donation: {
    guide: string;
    impact: {
      day: string;
      month: string;
      quarter: string;
    };
    section: {
      title: string;
      custom: string;
      button: string;
      tax: string;
    };
    modal: {
      title: string;
      bankInfo: string;
      accountHolder: string;
      bank: string;
      reference: string;
    };
  };
};

export const translations: { [key: string]: Translation } = {
  fr: {
    hero: {
      subtitle: "Agir ensemble, maintenant",
      banner: "65 000 € d'ici le 31 août pour équiper des espaces d'apprentissage temporaires – chaque jour compte !",
      floatingButton: "Faites un don maintenant",
      welcome: "Bienvenue sur la plateforme de don de Super-Novae",
      donate: "Faire un don",
      website: "Site internet",
    },
    about: {
      title: "Qui sommes nous ?",
      description: [
        "Super-Novae est une ONG française qui agit dans les zones de guerre pour aider les communautés à se reconstruire.",
        "Nous soutenons ceux qui veulent tourner la page du conflit – en trouvant un emploi, en lançant un projet, en aidant leur famille, ou simplement en reprenant leur vie en main.",
        "Votre don, c'est un geste simple, mais un vrai levier pour la paix.",
      ],
    },
    campaign: {
      title: "Gaza, un jour à l'école",
      about: {
        title: "À propos du projet",
        content: [
          "Depuis plus d'un an, avec le soutien de la France, Super-Novae et ses partenaires locaux emploient plus de 60 Gazaouis – enseignants, animateurs, psychologues – pour accompagner 1050 enfants déplacés internes.",
          "Ces enfants ont fui, parfois seuls, les bombardements qui frappent la bande de Gaza depuis le 7 octobre 2023. Grâce à ces équipes locales, ils retrouvent chaque jour un peu de stabilité, à travers des activités scolaires, du soutien affectif et des espaces de jeu bienveillants.",
          "Mais aujourd'hui, nos activités sont menacées, car les fonds manquent. Pour poursuivre notre action, nous faisons appel à votre générosité.",
          "Avec Super-Novae, 22 espaces temporaires d'apprentissage ont vu le jour dans les camps de réfugiés de Gaza, notamment à Deir Al-Balah. De véritables petites écoles où, chaque jour, 75 enfants retrouvent un cadre rassurant, en deux groupes, autour d'activités scolaires et ludiques : arabe, anglais, maths, sport, dessin, jeux…",
          "Chaque espace est animé par une équipe de 5 professionnels locaux, engagés pour offrir à ces enfants un peu de normalité, malgré la guerre.",
        ],
      },
    },
    progress: {
      goal: "Objectif",
      update: "La barre de progression se met à jour chaque jour ouvré",
      raised: "Récoltés",
      stats: {
        spaces: "4 ESPACES",
        spacesDesc: "d'apprentissage",
        children: "300 ENFANTS",
        childrenDesc: "Identifiés",
        months: "3 mois",
        monthsDesc: "d'éducation",
        target: "65 000€",
        targetDesc: "objectif",
      },
      credits: {
        images: "Images par Mohammad Kuhail",
        director: "Réalisation Mayes Najjar",
        editing: "Montage Mohamed Klaii, ARTRIP PRODUCTION",
      },
    },
    funding: {
      title: "Les fonds collectés serviront à",
      description: "Avec 65 000 €, nous pouvons accueillir 300 enfants par jour, pendant 3 mois, dans 4 de nos espaces d'apprentissage à Gaza — tout en maintenant notre équipe locale à mi-temps.",
      exceed: {
        title: "Et si nous dépassons cet objectif ?",
        content: "Nous pourrons offrir à encore plus d'enfants, et pour plus longtemps, un accès à l'éducation dans les camps de réfugiés.",
      },
      notMet: {
        title: "Et si nous n'y parvenons pas ?",
        content: "Les fonds collectés permettront à Super-Novae de distribuer des paniers alimentaires et éducatifs dans les initiatives communautaires locales. Chaque panier, d'une valeur de 6 €, contient des produits de première nécessité et un petit kit récréatif pour les enfants.",
      },
      taxInfo: "En soutenant Super-Novae, vous contribuez à offrir un avenir meilleur aux enfants de Gaza, tout en bénéficiant d'une réduction d'impôt de 66 % du montant de votre don, dans la limite de 20 % de votre revenu imposable. Ainsi, un don de 100 € ne vous coûtera réellement que 34 € après déduction fiscale.",
      conclusion: "On compte sur vous et les enfants de Gaza aussi.",
    },
    donation: {
      guide: "Pour vous guider",
      impact: {
        day: "1 journée d'éducation pour 1 enfant",
        month: "1 mois d'éducation pour 1 enfant",
        quarter: "3 mois d'éducation pour 1 enfant",
      },
      section: {
        title: "Faire un don",
        custom: "Montant libre",
        button: "Faire un don de",
        tax: "Déduction fiscale de 66% - Un don de",
      },
      modal: {
        title: "Faire un don",
        bankInfo: "Coordonnées bancaires de Super-Novae",
        accountHolder: "Titulaire du compte",
        bank: "Banque",
        reference: "Merci d'indiquer le nom du projet \"Aide d'urgence à Gaza\" dans le libellé de votre virement.",
      },
    },
  },
  en: {
    hero: {
      subtitle: "Acting together, now",
      banner: "€65,000 by August 31st to equip temporary learning spaces – every day counts!",
      floatingButton: "Donate now",
      welcome: "Welcome to Super-Novae's donation platform",
      donate: "Donate",
      website: "Website",
    },
    about: {
      title: "Who are we?",
      description: [
        "Super-Novae is a French NGO working in war zones to help communities rebuild.",
        "We support those who want to turn the page on conflict – by finding employment, starting a project, helping their family, or simply taking back control of their lives.",
        "Your donation is a simple gesture, but a real lever for peace.",
      ],
    },
    campaign: {
      title: "Gaza, a day at school",
      about: {
        title: "About the project",
        content: [
          "For over a year, with France's support, Super-Novae and its local partners have employed more than 60 Gazans – teachers, facilitators, psychologists – to support 1,050 internally displaced children.",
          "These children have fled, sometimes alone, the bombings that have struck the Gaza Strip since October 7, 2023. Thanks to these local teams, they find a bit of stability each day through educational activities, emotional support, and caring play spaces.",
          "But today, our activities are threatened because funds are running low. To continue our action, we need your generosity.",
          "With Super-Novae, 22 temporary learning spaces have been established in Gaza's refugee camps, particularly in Deir Al-Balah. These are real small schools where, each day, 75 children find a reassuring environment, in two groups, around educational and recreational activities: Arabic, English, math, sports, drawing, games...",
          "Each space is run by a team of 5 local professionals, committed to offering these children a bit of normalcy, despite the war.",
        ],
      },
    },
    progress: {
      goal: "Goal",
      update: "The progress bar is updated every working day",
      raised: "Raised",
      stats: {
        spaces: "4 SPACES",
        spacesDesc: "for learning",
        children: "300 CHILDREN",
        childrenDesc: "Identified",
        months: "3 months",
        monthsDesc: "of education",
        target: "€65,000",
        targetDesc: "goal",
      },
      credits: {
        images: "Images by Mohammad Kuhail",
        director: "Directed by Mayes Najjar",
        editing: "Edited by Mohamed Klaii, ARTRIP PRODUCTION",
      },
    },
    funding: {
      title: "How the funds will be used",
      description: "With €65,000, we can accommodate 300 children per day, for 3 months, in 4 of our learning spaces in Gaza — while maintaining our local team part-time.",
      exceed: {
        title: "What if we exceed this goal?",
        content: "We will be able to offer even more children, and for longer, access to education in the refugee camps.",
      },
      notMet: {
        title: "What if we don't reach it?",
        content: "The collected funds will allow Super-Novae to distribute food and educational packages through local community initiatives. Each package, worth €6, contains essential items and a small recreational kit for children.",
      },
      taxInfo: "By supporting Super-Novae, you contribute to offering a better future to Gaza's children, while benefiting from a 66% tax reduction on your donation, up to 20% of your taxable income. Thus, a donation of €100 will actually cost you only €34 after tax deduction.",
      conclusion: "We're counting on you, and so are the children of Gaza.",
    },
    donation: {
      guide: "Donation guide",
      impact: {
        day: "1 day of education for 1 child",
        month: "1 month of education for 1 child",
        quarter: "3 months of education for 1 child",
      },
      section: {
        title: "Make a donation",
        custom: "Custom amount",
        button: "DONATE",
        tax: "66% tax deduction - A donation of"
      },
      modal: {
        title: "Make a donation",
        bankInfo: "Super-Novae's bank details",
        accountHolder: "Account holder",
        bank: "Bank",
        reference: "Please indicate the project name \"Emergency Aid to Gaza\" in your transfer reference.",
      },
    },
  },
};