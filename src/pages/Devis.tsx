import { useParams } from 'react-router-dom'
import DevisConfigurator, { type DevisConfig } from '../components/DevisConfigurator'

/* Per-cas devis pages — each has its own URL (/devis/<cas>), tailored
   copy + mots-clés + sensible defaults. /devis (no param) = VIP. */

const CAS_DEVIS: Record<string, DevisConfig> = {
  parking: {
    label: 'Parking',
    title: 'La recharge pour votre parking.',
    tagline: 'Équipez vos places, supervisez la recharge et identifiez chaque utilisateur par badge.',
    keywords: ['Accès par badge RFID', 'Supervision multi-places', 'Facturation par utilisateur', 'Déploiement évolutif'],
    defaults: { puissance: '11', montage: 'pied', installation: 'evi' },
  },
  bureau: {
    label: 'Bureau',
    title: 'La recharge au bureau.',
    tagline: 'Offrez la recharge à vos collaborateurs, gérée et facturée simplement.',
    keywords: ['Recharge collaborateurs', 'Murale & discrète', 'Gestion des accès', 'Facturation interne'],
    defaults: { puissance: '11', montage: 'murale', installation: 'evi' },
  },
  entreprise: {
    label: 'Entreprise',
    title: 'Une flotte toujours chargée.',
    tagline: 'Vos véhicules d’entreprise démarrent chargés chaque matin, sans effort.',
    keywords: ['Flotte VE', 'Recharge nocturne', 'Supervision centralisée', 'Multi-bornes'],
    defaults: { puissance: '22', montage: 'pied', installation: 'evi' },
  },
  'station-service': {
    label: 'Station-service',
    title: 'Ajoutez la recharge à votre station.',
    tagline: 'Une recharge VE rapide, sans gros travaux — une nouvelle source de revenus.',
    keywords: ['Recharge accélérée 22 kW', 'Nouvelle recette VE', 'Pose rapide', 'Paiement & supervision'],
    defaults: { puissance: '22', montage: 'pied', installation: 'evi' },
  },
  supermarche: {
    label: 'Supermarché',
    title: 'Vos clients chargent en faisant leurs courses.',
    tagline: 'Fidélisez vos clients et valorisez votre parking avec des bornes intelligentes.',
    keywords: ['Fidélisation client', 'Temps de visite prolongé', 'Image responsable', 'Accès par badge'],
    defaults: { puissance: '22', montage: 'pied', installation: 'evi' },
  },
  public: {
    label: 'Espace public',
    title: 'La recharge sur l’espace public.',
    tagline: 'Des bornes robustes, intégrables au candélabre, pour la voirie et les espaces publics.',
    keywords: ['Intégration candélabre', 'Robuste IP54 · IK10', 'Accès public RFID', 'Conforme & certifiée'],
    defaults: { puissance: '22', montage: 'candelabre', installation: 'evi' },
  },
}

const VIP: DevisConfig = {
  label: 'Sur-mesure',
  title: 'Un projet sur-mesure, un accompagnement dédié.',
  tagline: 'Pour les déploiements multi-sites, grands comptes et besoins spécifiques — étude personnalisée et interlocuteur unique.',
  keywords: ['Accompagnement dédié', 'Multi-sites', 'Marque blanche', 'Étude personnalisée', 'Financement possible'],
  defaults: { puissance: '22', montage: 'pied', installation: 'evi', maintenance: 'annuelle' },
  vip: true,
}

export default function Devis() {
  const { cas } = useParams()
  const config = cas && CAS_DEVIS[cas] ? CAS_DEVIS[cas] : VIP
  return <DevisConfigurator key={cas ?? 'vip'} config={config} />
}
