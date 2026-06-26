'use client';

import { useState } from 'react';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import {
  Subscription,
  Category,
  BillingCycle,
  CancellationDifficulty,
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
} from '@/types/subscription';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import {
  Bell,
  Plus,
  Trash2,
  Edit,
  X,
  AlertTriangle,
  Calendar,
  DollarSign,
  TrendingUp,
  CheckCircle,
  XCircle,
  ExternalLink,
  RotateCcw,
  Settings,
} from 'lucide-react';

// Helper function for date formatting
const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

const getDaysUntil = (dateStr: string) => {
  const now = new Date();
  const target = new Date(dateStr);
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

// Subscription Card Component
function SubscriptionCard({
  subscription,
  onEdit,
  onDelete,
  onToggle,
  alertDays,
}: {
  subscription: Subscription;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
  alertDays: number;
}) {
  const daysUntil = getDaysUntil(subscription.nextRenewal);
  const isUrgent = daysUntil <= alertDays && daysUntil >= 0;
  const difficulty = DIFFICULTY_LABELS[subscription.cancellationDifficulty];

  return (
    <div
      className={`bg-white rounded-xl shadow-sm border-2 p-4 transition-all hover:shadow-md ${
        !subscription.isActive
          ? 'opacity-60 border-gray-200'
          : isUrgent
          ? 'border-red-300 bg-red-50'
          : 'border-gray-100'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{subscription.logo || '📦'}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{subscription.name}</h3>
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: CATEGORY_COLORS[subscription.category] + '20',
                color: CATEGORY_COLORS[subscription.category],
              }}
            >
              {CATEGORY_LABELS[subscription.category]}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onEdit}
            className="p-1.5 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded"
          >
            <Edit size={16} />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-gray-900">
            {subscription.price.toFixed(2)}
            <span className="text-sm font-normal text-gray-500">
              {subscription.currency}/{subscription.billingCycle === 'yearly' ? 'an' : subscription.billingCycle === 'monthly' ? 'mois' : 'sem'}
            </span>
          </p>
          <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
            <Calendar size={14} />
            Renouvellement: {formatDate(subscription.nextRenewal)}
          </p>
        </div>
        {isUrgent && subscription.isActive && (
          <div className="flex items-center gap-1 text-red-600 bg-red-100 px-2 py-1 rounded-full text-xs font-medium">
            <AlertTriangle size={14} />
            {daysUntil === 0 ? "Aujourd'hui!" : `${daysUntil}j`}
          </div>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs">
          <span>Annulation:</span>
          <span style={{ color: difficulty.color }} className="font-medium">
            {difficulty.emoji} {difficulty.label}
          </span>
        </div>
        <button
          onClick={onToggle}
          className={`text-xs px-2 py-1 rounded-full font-medium ${
            subscription.isActive
              ? 'bg-green-100 text-green-700'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          {subscription.isActive ? 'Actif' : 'Inactif'}
        </button>
      </div>
    </div>
  );
}


// Modal Component
function Modal({
  isOpen,
  onClose,
  title,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

// Subscription Form Component
function SubscriptionForm({
  initialData,
  onSubmit,
  onCancel,
}: {
  initialData?: Subscription;
  onSubmit: (data: Omit<Subscription, 'id'>) => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Omit<Subscription, 'id'>>({
    name: initialData?.name || '',
    logo: initialData?.logo || '📦',
    price: initialData?.price || 9.99,
    currency: initialData?.currency || '€',
    billingCycle: initialData?.billingCycle || 'monthly',
    category: initialData?.category || 'other',
    nextRenewal: initialData?.nextRenewal || new Date().toISOString().split('T')[0],
    startDate: initialData?.startDate || new Date().toISOString().split('T')[0],
    cancellationDifficulty: initialData?.cancellationDifficulty || 'easy',
    cancellationUrl: initialData?.cancellationUrl || '',
    cancellationSteps: initialData?.cancellationSteps || [],
    notes: initialData?.notes || '',
    isActive: initialData?.isActive ?? true,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Emoji</label>
          <input
            type="text"
            value={formData.logo}
            onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Prix</label>
          <input
            type="number"
            step="0.01"
            required
            value={formData.price}
            onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Devise</label>
          <select
            value={formData.currency}
            onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="€">€ EUR</option>
            <option value="$">$ USD</option>
            <option value="£">£ GBP</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Cycle</label>
          <select
            value={formData.billingCycle}
            onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value as BillingCycle })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="monthly">Mensuel</option>
            <option value="yearly">Annuel</option>
            <option value="weekly">Hebdo</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Difficulté annulation</label>
          <select
            value={formData.cancellationDifficulty}
            onChange={(e) => setFormData({ ...formData, cancellationDifficulty: e.target.value as CancellationDifficulty })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {Object.entries(DIFFICULTY_LABELS).map(([key, { label, emoji }]) => (
              <option key={key} value={key}>{emoji} {label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Prochain renouvellement</label>
          <input
            type="date"
            required
            value={formData.nextRenewal}
            onChange={(e) => setFormData({ ...formData, nextRenewal: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
          <input
            type="date"
            required
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">URL d&apos;annulation</label>
        <input
          type="url"
          value={formData.cancellationUrl}
          onChange={(e) => setFormData({ ...formData, cancellationUrl: e.target.value })}
          placeholder="https://..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={2}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
        >
          Annuler
        </button>
        <button
          type="submit"
          className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          {initialData ? 'Modifier' : 'Ajouter'}
        </button>
      </div>
    </form>
  );
}


// Cancellation Guide Component
function CancellationGuide({ subscription }: { subscription: Subscription }) {
  const difficulty = DIFFICULTY_LABELS[subscription.cancellationDifficulty];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <span className="text-3xl">{subscription.logo}</span>
        <div>
          <h3 className="font-semibold">{subscription.name}</h3>
          <span
            className="text-sm px-2 py-0.5 rounded-full"
            style={{ backgroundColor: difficulty.color + '20', color: difficulty.color }}
          >
            {difficulty.emoji} Annulation {difficulty.label.toLowerCase()}
          </span>
        </div>
      </div>

      {subscription.cancellationSteps && subscription.cancellationSteps.length > 0 && (
        <div>
          <h4 className="font-medium text-gray-700 mb-2">Étapes d&apos;annulation:</h4>
          <ol className="list-decimal list-inside space-y-1 text-sm text-gray-600">
            {subscription.cancellationSteps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      )}

      {subscription.cancellationUrl && (
        <a
          href={subscription.cancellationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-blue-600 hover:underline text-sm"
        >
          <ExternalLink size={14} />
          Ouvrir la page d&apos;annulation
        </a>
      )}

      {subscription.notes && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
          <p className="text-sm text-yellow-800">⚠️ {subscription.notes}</p>
        </div>
      )}
    </div>
  );
}

// Stats Card Component
function StatCard({
  icon: Icon,
  title,
  value,
  subtitle,
  color = 'blue',
}: {
  icon: typeof DollarSign;
  title: string;
  value: string;
  subtitle?: string;
  color?: 'blue' | 'green' | 'purple' | 'red';
}) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    red: 'bg-red-50 text-red-600',
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${colorClasses[color]}`}>
          <Icon size={20} />
        </div>
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="text-xl font-bold text-gray-900">{value}</p>
          {subtitle && <p className="text-xs text-gray-400">{subtitle}</p>}
        </div>
      </div>
    </div>
  );
}

// Alerts Panel Component
function AlertsPanel({
  renewals,
  onViewCancellation,
}: {
  renewals: Subscription[];
  onViewCancellation: (sub: Subscription) => void;
}) {
  if (renewals.length === 0) {
    return (
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
        <CheckCircle className="text-green-600" size={24} />
        <p className="text-green-800">Aucun renouvellement proche. Tout va bien! 🎉</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-red-200 overflow-hidden">
      <div className="bg-red-50 px-4 py-3 border-b border-red-200 flex items-center gap-2">
        <Bell className="text-red-600" size={20} />
        <h3 className="font-semibold text-red-800">Renouvellements à venir</h3>
        <span className="bg-red-600 text-white text-xs px-2 py-0.5 rounded-full ml-auto">
          {renewals.length}
        </span>
      </div>
      <div className="divide-y divide-gray-100">
        {renewals.map((sub) => {
          const daysUntil = getDaysUntil(sub.nextRenewal);
          return (
            <div
              key={sub.id}
              className="p-3 flex items-center justify-between hover:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{sub.logo}</span>
                <div>
                  <p className="font-medium text-gray-900">{sub.name}</p>
                  <p className="text-sm text-gray-500">
                    {sub.price.toFixed(2)}€ • {formatDate(sub.nextRenewal)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-sm font-medium px-2 py-1 rounded-full ${
                    daysUntil <= 3
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {daysUntil === 0 ? "Aujourd'hui!" : `Dans ${daysUntil}j`}
                </span>
                <button
                  onClick={() => onViewCancellation(sub)}
                  className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded hover:bg-gray-200"
                >
                  Guide
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// Main Component
export default function Home() {
  const {
    subscriptions,
    alertSettings,
    isLoaded,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    toggleSubscriptionActive,
    setAlertSettings,
    getUpcomingRenewals,
    getTotalMonthlyCost,
    getTotalYearlyCost,
    getCostByCategory,
    getMonthlySpendingHistory,
    resetToMockData,
  } = useSubscriptions();

  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState<Subscription | null>(null);
  const [showCancellationGuide, setShowCancellationGuide] = useState<Subscription | null>(null);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'list' | 'stats'>('dashboard');

  const upcomingRenewals = getUpcomingRenewals(alertSettings.daysBeforeRenewal);
  const totalMonthly = getTotalMonthlyCost();
  const totalYearly = getTotalYearlyCost();
  const costByCategory = getCostByCategory();
  const spendingHistory = getMonthlySpendingHistory();
  const activeCount = subscriptions.filter(s => s.isActive).length;

  const categoryData = Object.entries(costByCategory).map(([category, cost]) => ({
    name: CATEGORY_LABELS[category as Category] || category,
    value: Math.round(cost * 100) / 100,
    color: CATEGORY_COLORS[category as Category] || '#9CA3AF',
  }));

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                <Bell className="text-white" size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">SubTracker</h1>
                <p className="text-sm text-gray-500">Gérez vos abonnements</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={resetToMockData}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
                title="Réinitialiser les données"
              >
                <RotateCcw size={20} />
              </button>
              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <Plus size={20} />
                <span className="hidden sm:inline">Ajouter</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex gap-4">
            {[
              { id: 'dashboard', label: 'Tableau de bord', icon: TrendingUp },
              { id: 'list', label: 'Mes abonnements', icon: Calendar },
              { id: 'stats', label: 'Statistiques', icon: DollarSign },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-3 border-b-2 transition-colors ${
                  activeTab === id
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon size={18} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                icon={DollarSign}
                label="Coût mensuel"
                value={`${totalMonthly.toFixed(2)}€`}
                color="indigo"
              />
              <StatCard
                icon={Calendar}
                label="Coût annuel"
                value={`${totalYearly.toFixed(2)}€`}
                color="emerald"
              />
              <StatCard
                icon={CheckCircle}
                label="Abonnements actifs"
                value={activeCount.toString()}
                color="blue"
              />
              <StatCard
                icon={AlertTriangle}
                label="Renouvellements proches"
                value={upcomingRenewals.length.toString()}
                color="amber"
              />
            </div>

            {/* Alerts Panel */}
            {upcomingRenewals.length > 0 && (
              <AlertsPanel
                renewals={upcomingRenewals}
                alertDays={alertSettings.daysBeforeRenewal}
                onViewCancellation={setShowCancellationGuide}
              />
            )}

            {/* Quick Overview Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Category Breakdown */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Répartition par catégorie</h3>
                {categoryData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                        label={({ name, value }) => `${name}: ${value}€`}
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}€/mois`} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-[250px] flex items-center justify-center text-gray-400">
                    Aucun abonnement actif
                  </div>
                )}
              </div>

              {/* Spending History */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Évolution des dépenses</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={spendingHistory}>
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => `${value}€`} />
                    <Bar dataKey="amount" fill="#6366F1" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'list' && (
          <div className="space-y-4">
            {subscriptions.length === 0 ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                <Bell className="mx-auto text-gray-300 mb-4" size={48} />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Aucun abonnement</h3>
                <p className="text-gray-500 mb-4">Ajoutez vos premiers abonnements pour commencer à les tracker</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  Ajouter un abonnement
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {subscriptions.map(sub => (
                  <SubscriptionCard
                    key={sub.id}
                    subscription={sub}
                    onEdit={() => setEditingSubscription(sub)}
                    onDelete={() => deleteSubscription(sub.id)}
                    onToggle={() => toggleSubscriptionActive(sub.id)}
                    alertDays={alertSettings.daysBeforeRenewal}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="space-y-6">
            {/* Alert Settings */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center gap-2 mb-4">
                <Settings size={20} className="text-gray-600" />
                <h3 className="font-semibold text-gray-900">Paramètres d'alerte</h3>
              </div>
              <div className="flex items-center gap-4">
                <label className="text-sm text-gray-600">M'alerter</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={alertSettings.daysBeforeRenewal}
                  onChange={(e) => setAlertSettings({ ...alertSettings, daysBeforeRenewal: parseInt(e.target.value) || 7 })}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-center"
                />
                <span className="text-sm text-gray-600">jours avant renouvellement</span>
              </div>
            </div>

            {/* Detailed Stats */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Résumé financier</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Coût mensuel total</span>
                  <span className="font-semibold text-gray-900">{totalMonthly.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Coût annuel total</span>
                  <span className="font-semibold text-gray-900">{totalYearly.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">Abonnements actifs</span>
                  <span className="font-semibold text-gray-900">{activeCount}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600">Abonnements inactifs</span>
                  <span className="font-semibold text-gray-900">{subscriptions.length - activeCount}</span>
                </div>
              </div>
            </div>

            {/* Category Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Détail par catégorie</h3>
              <div className="space-y-2">
                {Object.entries(costByCategory).map(([cat, cost]) => (
                  <div key={cat} className="flex items-center gap-3">
                    <div
                      className="w-4 h-4 rounded"
                      style={{ backgroundColor: CATEGORY_COLORS[cat as Category] }}
                    />
                    <span className="flex-1 text-gray-700">{CATEGORY_LABELS[cat as Category]}</span>
                    <span className="font-medium text-gray-900">{cost.toFixed(2)}€/mois</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Add Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Ajouter un abonnement">
        <SubscriptionForm
          onSubmit={(data) => {
            addSubscription(data);
            setShowAddModal(false);
          }}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={!!editingSubscription}
        onClose={() => setEditingSubscription(null)}
        title="Modifier l'abonnement"
      >
        {editingSubscription && (
          <SubscriptionForm
            subscription={editingSubscription}
            onSubmit={(data) => {
              updateSubscription(editingSubscription.id, data);
              setEditingSubscription(null);
            }}
            onCancel={() => setEditingSubscription(null)}
          />
        )}
      </Modal>

      {/* Cancellation Guide Modal */}
      <Modal
        isOpen={!!showCancellationGuide}
        onClose={() => setShowCancellationGuide(null)}
        title="Guide d'annulation"
      >
        {showCancellationGuide && (
          <CancellationGuide subscription={showCancellationGuide} />
        )}
      </Modal>
    </div>
  );
}
