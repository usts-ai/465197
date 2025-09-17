export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: "ouvert" | "en_cours" | "résolu" | "fermé";
  priority: "faible" | "moyenne" | "élevée" | "critique";
  date: string;
  assignedTo: string;
  userId: string;
}

export interface User {
  id: string;
  name: string;
  role: string;
  department: string;
  avatar: string;
}

export interface KPI {
  id: string;
  title: string;
  value: number;
  change: number;
  unit: string;
  icon: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  message: string;
  timestamp: string;
}

export const mockTickets: Ticket[] = [
  {
    id: "T-1001",
    title: "Erreur lors de la création d'une commande client",
    description: "Impossible de finaliser une commande client dans l'ERP, erreur 500 affichée",
    status: "ouvert",
    priority: "élevée",
    date: "2025-09-15",
    assignedTo: "Support Technique",
    userId: "U-103"
  },
  {
    id: "T-1002",
    title: "Problème d'accès au module Finance",
    description: "Message d'erreur lors de l'accès au tableau de bord financier",
    status: "en_cours",
    priority: "moyenne",
    date: "2025-09-16",
    assignedTo: "Équipe Sécurité",
    userId: "U-105"
  },
  {
    id: "T-1003",
    title: "Comment configurer un nouveau fournisseur ?",
    description: "Besoin d'aide pour ajouter un nouveau fournisseur dans le système",
    status: "résolu",
    priority: "faible",
    date: "2025-09-14",
    assignedTo: "Support Fonctionnel",
    userId: "U-107"
  },
  {
    id: "T-1004",
    title: "Données de stock incorrectes",
    description: "Les quantités affichées ne correspondent pas à l'inventaire physique",
    status: "ouvert",
    priority: "critique",
    date: "2025-09-17",
    assignedTo: "Équipe Data",
    userId: "U-102"
  },
  {
    id: "T-1005",
    title: "Rapport mensuel non généré",
    description: "Le rapport automatique de fin de mois n'a pas été généré",
    status: "en_cours",
    priority: "élevée",
    date: "2025-09-13",
    assignedTo: "Support Technique",
    userId: "U-101"
  }
];

export const mockUsers: User[] = [
  {
    id: "U-101",
    name: "Thomas Dubois",
    role: "Directeur Commercial",
    department: "Ventes",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: "U-102",
    name: "Sophie Martin",
    role: "Responsable Logistique",
    department: "Opérations",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: "U-103",
    name: "Alexandre Petit",
    role: "Chargé de clientèle",
    department: "Service Client",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: "U-104",
    name: "Marie Dupont",
    role: "Comptable",
    department: "Finance",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: "U-105",
    name: "Lucas Bernard",
    role: "Chef de Projet",
    department: "IT",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: "U-106",
    name: "Émilie Robert",
    role: "Responsable RH",
    department: "Ressources Humaines",
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
  },
  {
    id: "U-107",
    name: "Nicolas Moreau",
    role: "Acheteur",
    department: "Achats",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80"
  }
];

export const mockKPIs: KPI[] = [
  {
    id: "kpi-1",
    title: "Tickets résolus",
    value: 48,
    change: 12.5,
    unit: "tickets",
    icon: "✓"
  },
  {
    id: "kpi-2",
    title: "Temps moyen de réponse",
    value: 2.3,
    change: -15.4,
    unit: "heures",
    icon: "⏱"
  },
  {
    id: "kpi-3",
    title: "Taux de satisfaction",
    value: 92,
    change: 3.8,
    unit: "%",
    icon: "★"
  },
  {
    id: "kpi-4",
    title: "Requêtes en attente",
    value: 15,
    change: -8.2,
    unit: "tickets",
    icon: "⏳"
  }
];

export const mockFAQs: FAQ[] = [
  {
    id: "faq-1",
    question: "Comment créer un nouveau client dans l'ERP ?",
    answer: "Accédez au module Clients, cliquez sur 'Nouveau client' et remplissez tous les champs obligatoires marqués d'un astérisque.",
    category: "Clients"
  },
  {
    id: "faq-2",
    question: "Comment générer un rapport de ventes mensuel ?",
    answer: "Dans le module Rapports, sélectionnez 'Ventes', puis 'Mensuel', et enfin choisissez le mois et l'année souhaités avant de cliquer sur 'Générer'.",
    category: "Rapports"
  },
  {
    id: "faq-3",
    question: "Comment modifier mes préférences de notification ?",
    answer: "Accédez à votre profil utilisateur en cliquant sur votre avatar, puis sur 'Préférences'. Dans l'onglet 'Notifications', ajustez les paramètres selon vos besoins.",
    category: "Paramètres"
  },
  {
    id: "faq-4",
    question: "Comment créer un bon de commande fournisseur ?",
    answer: "Dans le module Achats, cliquez sur 'Nouveau bon de commande', sélectionnez le fournisseur et ajoutez les articles nécessaires avant de valider.",
    category: "Achats"
  },
  {
    id: "faq-5",
    question: "Comment consulter l'historique des modifications d'une fiche produit ?",
    answer: "Ouvrez la fiche du produit concerné, puis cliquez sur l'onglet 'Historique' pour voir toutes les modifications avec leurs dates et les utilisateurs associés.",
    category: "Produits"
  }
];

export const mockChatHistory: ChatMessage[] = [
  {
    id: "msg-1",
    sender: "user",
    message: "Bonjour, j'ai besoin d'aide pour utiliser le module de facturation.",
    timestamp: "10:02"
  },
  {
    id: "msg-2",
    sender: "ai",
    message: "Bonjour ! Je suis ravi de vous aider avec le module de facturation. Que souhaitez-vous faire exactement ?",
    timestamp: "10:02"
  },
  {
    id: "msg-3",
    sender: "user",
    message: "Je n'arrive pas à trouver comment ajouter une remise sur une facture client.",
    timestamp: "10:03"
  },
  {
    id: "msg-4",
    sender: "ai",
    message: "Pour ajouter une remise sur une facture client, suivez ces étapes : 1) Ouvrez la facture concernée, 2) Cliquez sur 'Options avancées' en bas du formulaire, 3) Dans la section 'Remises', saisissez le montant ou le pourcentage souhaité, 4) Validez avec 'Appliquer'. Est-ce que cela répond à votre question ?",
    timestamp: "10:03"
  },
  {
    id: "msg-5",
    sender: "user",
    message: "Oui, merci ! Une autre question : peut-on définir des remises par défaut pour certains clients ?",
    timestamp: "10:05"
  },
  {
    id: "msg-6",
    sender: "ai",
    message: "Absolument ! Pour définir des remises par défaut pour certains clients : 1) Accédez à la fiche du client dans le module 'Clients', 2) Ouvrez l'onglet 'Conditions commerciales', 3) Dans la section 'Remises', configurez les remises par défaut, 4) Enregistrez les modifications. Ces remises seront automatiquement appliquées lors de la création de nouvelles factures pour ce client.",
    timestamp: "10:06"
  }
];

export const chartData = {
  ticketsPerDay: [
    { jour: "Lun", ouverts: 12, résolus: 8 },
    { jour: "Mar", ouverts: 14, résolus: 10 },
    { jour: "Mer", ouverts: 8, résolus: 12 },
    { jour: "Jeu", ouverts: 10, résolus: 9 },
    { jour: "Ven", ouverts: 15, résolus: 14 },
    { jour: "Sam", ouverts: 5, résolus: 7 },
    { jour: "Dim", ouverts: 3, résolus: 4 }
  ],
  ticketsByCategory: [
    { name: "Facturation", value: 28 },
    { name: "Stocks", value: 22 },
    { name: "Rapports", value: 17 },
    { name: "Accès", value: 15 },
    { name: "Performance", value: 10 },
    { name: "Autre", value: 8 }
  ],
  userSatisfaction: [
    { mois: "Jan", score: 4.2 },
    { mois: "Fév", score: 4.1 },
    { mois: "Mar", score: 4.3 },
    { mois: "Avr", score: 4.4 },
    { mois: "Mai", score: 4.5 },
    { mois: "Juin", score: 4.3 },
    { mois: "Juil", score: 4.6 },
    { mois: "Août", score: 4.7 },
    { mois: "Sep", score: 4.8 }
  ]
};
