/**
 * Badge-Definitionen (siehe badge-design-system.md).
 * Länder-Badges werden aus den 48 Teams generiert (eine Regel, viele Badges).
 */
import { allCountryCodes, team } from './index';

export type BadgeType =
  | 'countryCompleted'
  | 'squadSpotter'
  | 'matchMaster'
  | 'continentCompleted'
  | 'special';

export type BadgeDefinition = {
  id: string;
  type: BadgeType;
  title: string;
  description: string;
  icon: string;
  unlockRule: string;
  rewardColor?: 'gold' | 'green' | 'blue';
};

export const countryBadges: BadgeDefinition[] = allCountryCodes.map((code) => {
  const t = team(code);
  return {
    id: `country-${code}`,
    type: 'countryCompleted',
    title: `${t.name}-Profi`,
    description: `${t.name} entdeckt, auf der Karte gefunden und das Quiz geschafft.`,
    icon: t.flag,
    unlockRule: `country:${code}:completed`,
    rewardColor: 'gold',
  };
});

export function countryBadge(code: string): BadgeDefinition | undefined {
  return countryBadges.find((b) => b.id === `country-${code}`);
}
