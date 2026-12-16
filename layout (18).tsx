import '@fontsource-variable/public-sans';
import './globals.css';
import type { Metadata } from 'next';
import NetworkBg from '@/components/NetworkBg';

export const metadata: Metadata = {
  title: 'Sellora | Ta boutique et tes ventes au même endroit',
  description: 'Crée ta boutique, gère tes produits, tes commandes et tes clients depuis un seul tableau de bord Sellora.',
  applicationName: 'Sellora',
  icons: { icon: '/sellora.svg', shortcut: '/sellora.svg' },
};

export default function L({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body><NetworkBg />{children}</body></html>;
}
