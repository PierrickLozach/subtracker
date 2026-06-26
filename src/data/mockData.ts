import { Subscription, PaymentHistory } from '@/types/subscription';

// Helper to generate dates
const addDays = (date: Date, days: number): string => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result.toISOString().split('T')[0];
};

const today = new Date();
const formatDate = (d: Date) => d.toISOString().split('T')[0];

export const mockSubscriptions: Subscription[] = [
  {
    id: '1',
    name: 'Netflix',
    logo: '🎬',
    price: 15.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'streaming',
    nextRenewal: addDays(today, 5), // Alerte proche!
    startDate: '2022-03-15',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://www.netflix.com/cancelplan',
    cancellationSteps: [
      'Connectez-vous à votre compte Netflix',
      'Allez dans Compte > Abonnement',
      'Cliquez sur "Annuler l\'abonnement"',
      'Confirmez l\'annulation'
    ],
    isActive: true,
  },
  {
    id: '2',
    name: 'Spotify Premium',
    logo: '🎵',
    price: 10.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'music',
    nextRenewal: addDays(today, 12),
    startDate: '2021-06-01',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://www.spotify.com/account/subscription/',
    cancellationSteps: [
      'Allez sur spotify.com/account',
      'Section "Votre abonnement"',
      'Cliquez sur "Modifier ou annuler"',
      'Suivez les étapes de confirmation'
    ],
    isActive: true,
  },
  {
    id: '3',
    name: 'Adobe Creative Cloud',
    logo: '🎨',
    price: 59.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'productivity',
    nextRenewal: addDays(today, 3), // Alerte très proche!
    startDate: '2023-01-10',
    cancellationDifficulty: 'hard',
    cancellationUrl: 'https://account.adobe.com/plans',
    cancellationSteps: [
      'Connectez-vous à account.adobe.com',
      'Allez dans "Gérer l\'abonnement"',
      'Cliquez sur "Annuler l\'abonnement"',
      'Préparez-vous à des frais de résiliation anticipée',
      'Passez par le chat Adobe si le bouton ne fonctionne pas',
      'Refusez toutes les offres de rétention'
    ],
    notes: 'Attention: Frais de résiliation de 50% des mois restants si annulation avant terme',
    isActive: true,
  },
  {
    id: '4',
    name: 'Basic-Fit',
    logo: '💪',
    price: 29.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'fitness',
    nextRenewal: addDays(today, 8),
    startDate: '2024-01-01',
    cancellationDifficulty: 'hard',
    cancellationUrl: 'https://www.basic-fit.com/contact',
    cancellationSteps: [
      'Envoyez un recommandé avec AR au siège',
      'Respectez le préavis de 30 jours',
      'Ou passez en salle avec pièce d\'identité',
      'Conservez une copie de tous les documents'
    ],
    notes: 'Préavis de 30 jours obligatoire',
    isActive: true,
  },
  {
    id: '5',
    name: 'Disney+',
    logo: '🏰',
    price: 8.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'streaming',
    nextRenewal: addDays(today, 18),
    startDate: '2023-11-01',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://www.disneyplus.com/account/subscription',
    cancellationSteps: [
      'Connectez-vous à Disney+',
      'Allez dans Compte > Abonnement',
      'Cliquez sur "Annuler l\'abonnement"'
    ],
    isActive: true,
  },
  {
    id: '6',
    name: 'Amazon Prime',
    logo: '📦',
    price: 69.90,
    currency: '€',
    billingCycle: 'yearly',
    nextRenewal: addDays(today, 45),
    startDate: '2020-05-15',
    category: 'streaming',
    cancellationDifficulty: 'medium',
    cancellationUrl: 'https://www.amazon.fr/gp/primecentral',
    cancellationSteps: [
      'Allez sur amazon.fr/gp/primecentral',
      'Cliquez sur "Mettre fin à l\'abonnement"',
      'Passez les 4-5 écrans de rétention',
      'Confirmez l\'annulation finale'
    ],
    isActive: true,
  },
  {
    id: '7',
    name: 'iCloud+ 200Go',
    logo: '☁️',
    price: 2.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'cloud',
    nextRenewal: addDays(today, 22),
    startDate: '2019-09-01',
    cancellationDifficulty: 'easy',
    cancellationSteps: [
      'Réglages iPhone > [Votre nom] > iCloud',
      'Gérer le stockage > Changer de forfait',
      'Sélectionnez 5 Go (gratuit)'
    ],
    isActive: true,
  },
  {
    id: '8',
    name: 'Xbox Game Pass Ultimate',
    logo: '🎮',
    price: 14.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'gaming',
    nextRenewal: addDays(today, 2), // Très proche!
    startDate: '2024-02-01',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://account.microsoft.com/services',
    cancellationSteps: [
      'Allez sur account.microsoft.com/services',
      'Trouvez Xbox Game Pass',
      'Cliquez sur "Gérer" puis "Annuler"'
    ],
    isActive: true,
  },
  {
    id: '9',
    name: 'Le Monde',
    logo: '📰',
    price: 9.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'news',
    nextRenewal: addDays(today, 14),
    startDate: '2024-06-01',
    cancellationDifficulty: 'medium',
    cancellationUrl: 'https://secure.lemonde.fr/sfuser/compte',
    cancellationSteps: [
      'Connectez-vous à votre espace abonné',
      'Allez dans "Mon abonnement"',
      'Contactez le service client par email ou téléphone',
      'Demandez l\'annulation par écrit'
    ],
    isActive: true,
  },
  {
    id: '10',
    name: 'Notion',
    logo: '📝',
    price: 8.00,
    currency: '€',
    billingCycle: 'monthly',
    category: 'productivity',
    nextRenewal: addDays(today, 25),
    startDate: '2023-08-01',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://www.notion.so/my-account',
    cancellationSteps: [
      'Allez dans Settings & Members',
      'Plans & Billing',
      'Downgrade to Free'
    ],
    isActive: true,
  },
  {
    id: '11',
    name: 'YouTube Premium',
    logo: '▶️',
    price: 12.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'streaming',
    nextRenewal: addDays(today, 7),
    startDate: '2022-12-01',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://www.youtube.com/paid_memberships',
    cancellationSteps: [
      'Allez sur youtube.com/paid_memberships',
      'Cliquez sur "Gérer l\'abonnement"',
      'Annuler l\'abonnement'
    ],
    isActive: true,
  },
  {
    id: '12',
    name: 'Dropbox Plus',
    logo: '📁',
    price: 11.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'cloud',
    nextRenewal: addDays(today, 30),
    startDate: '2021-04-15',
    cancellationDifficulty: 'medium',
    cancellationUrl: 'https://www.dropbox.com/account/plan',
    cancellationSteps: [
      'Allez sur dropbox.com/account/plan',
      'Cliquez sur "Annuler l\'abonnement"',
      'Passez les offres de rétention',
      'Confirmez le downgrade'
    ],
    isActive: true,
  },
  {
    id: '13',
    name: 'ChatGPT Plus',
    logo: '🤖',
    price: 20.00,
    currency: '€',
    billingCycle: 'monthly',
    category: 'productivity',
    nextRenewal: addDays(today, 10),
    startDate: '2024-01-15',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://chat.openai.com/settings/subscription',
    cancellationSteps: [
      'Allez dans Settings > Subscription',
      'Cliquez sur "Manage subscription"',
      'Cancel plan'
    ],
    isActive: true,
  },
  {
    id: '14',
    name: 'Deezer Premium',
    logo: '🎧',
    price: 10.99,
    currency: '€',
    billingCycle: 'monthly',
    category: 'music',
    nextRenewal: addDays(today, 20),
    startDate: '2023-03-01',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://www.deezer.com/account/subscription',
    cancellationSteps: [
      'Allez sur deezer.com/account',
      'Section Abonnement',
      'Gérer mon abonnement > Résilier'
    ],
    isActive: false, // Déjà annulé
  },
  {
    id: '15',
    name: 'NordVPN',
    logo: '🔒',
    price: 83.88,
    currency: '€',
    billingCycle: 'yearly',
    category: 'other',
    nextRenewal: addDays(today, 120),
    startDate: '2023-10-01',
    cancellationDifficulty: 'medium',
    cancellationUrl: 'https://my.nordaccount.com/dashboard/',
    cancellationSteps: [
      'Connectez-vous à nordaccount.com',
      'Dashboard > Subscription',
      'Cancel automatic payments',
      'Contactez le support pour remboursement (30 jours)'
    ],
    isActive: true,
  },
  {
    id: '16',
    name: 'Figma Pro',
    logo: '🎯',
    price: 12.00,
    currency: '€',
    billingCycle: 'monthly',
    category: 'productivity',
    nextRenewal: addDays(today, 15),
    startDate: '2024-03-01',
    cancellationDifficulty: 'easy',
    cancellationUrl: 'https://www.figma.com/settings',
    cancellationSteps: [
      'Settings > Account',
      'Plan and billing',
      'Downgrade to Starter (free)'
    ],
    isActive: true,
  },
];

// Generate payment history based on subscriptions
export const generatePaymentHistory = (subscriptions: Subscription[]): PaymentHistory[] => {
  const history: PaymentHistory[] = [];
  const now = new Date();
  
  subscriptions.forEach(sub => {
    if (!sub.isActive) return;
    
    const monthsToGenerate = sub.billingCycle === 'yearly' ? 2 : 6;
    const interval = sub.billingCycle === 'yearly' ? 365 : sub.billingCycle === 'monthly' ? 30 : 7;
    
    for (let i = 1; i <= monthsToGenerate; i++) {
      const paymentDate = new Date(now);
      paymentDate.setDate(paymentDate.getDate() - (interval * i));
      
      if (paymentDate >= new Date(sub.startDate)) {
        history.push({
          id: `${sub.id}-${i}`,
          subscriptionId: sub.id,
          amount: sub.price,
          date: formatDate(paymentDate),
          status: Math.random() > 0.05 ? 'paid' : 'failed',
        });
      }
    }
  });
  
  return history.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const mockPaymentHistory = generatePaymentHistory(mockSubscriptions);
