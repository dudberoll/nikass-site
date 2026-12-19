export const ESS_SLUG = "sistema-hraneniya-energii-ess-10-240-vt-ch-6-2-kvt";

export type CatalogModelGroup = {
  name: string;
  canonicalSlug: string;
  memberSlugs: readonly string[];
};

const catalogModelGroups = [
  {
    name: "Автомобильный инвертор — чистая синусоида",
    canonicalSlug: "invertor-avtomobilnyy-800",
    memberSlugs: [
      "invertor-avtomobilnyy-800",
      "invertor-avtomobilnyy-1300",
      "invertor-avtomobilnyy-1800",
      "invertor-avtomobilnyy-2500",
      "invertor-avtomobilnyy-3000",
      "invertor-avtomobilnyy-3500",
    ],
  },
  {
    name: "Автомобильный инвертор — модифицированная синусоида",
    canonicalSlug: "invertor-avtomobilnyy-600",
    memberSlugs: [
      "invertor-avtomobilnyy-600",
      "invertor-avtomobilnyy-1200",
      "invertor-avtomobilnyy-1600",
      "invertor-avtomobilnyy-2300",
    ],
  },
  {
    name: "Портативная зарядная станция NS-93",
    canonicalSlug: "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah-153-6wh",
    memberSlugs: [
      "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah-153-6wh",
      "portativnaya-zaryadnaya-stantsiya-300vt-64000-mah-205wh",
      "portativnaya-zaryadnaya-stantsiya-500-vt-112500-mah-360wh",
    ],
  },
  {
    name: "Портативная зарядная станция NS-69",
    canonicalSlug: "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah",
    memberSlugs: [
      "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah",
      "portativnaya-zaryadnaya-stantsiya-300-w-72000-mah",
      "portativnaya-zaryadnaya-stantsiya-500w-160000mah",
    ],
  },
  {
    name: "Портативная зарядная станция NS-63",
    canonicalSlug: "portativnaya-elektrostantsiya-168000-mah-600w",
    memberSlugs: [
      "portativnaya-elektrostantsiya-168000-mah-600w",
      "portativnaya-elektrostantsiya-240000-mah-800w",
    ],
  },
  {
    name: "Портативная зарядная станция NS-31",
    canonicalSlug: "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah-2",
    memberSlugs: [
      "portativnaya-zaryadnaya-stantsiya-150-vt-48000-mah-2",
      "portativnaya-zaryadnaya-stantsiya-300-vt-96000-mah",
    ],
  },
  {
    name: "Портативная солнечная панель",
    canonicalSlug: "portativnaya-solnechnaya-panel-30w-18-v",
    memberSlugs: [
      "portativnaya-solnechnaya-panel-30w-18-v",
      "portativnaya-solnechnaya-panel-50w-18v",
      "portativnaya-solnechnaya-panel-100w-20v",
      "solnechnaya-panel-450-vt-41-v",
    ],
  },
  {
    name: "Гибкая солнечная панель",
    canonicalSlug: "gibkaya-solnechnaya-panel-30w-18v",
    memberSlugs: [
      "gibkaya-solnechnaya-panel-30w-18v",
      "gibkaya-solnechnaya-panel-50w-18v",
      "gibkaya-solnechnaya-panel-100w-17v",
      "gibkaya-solnechnaya-panel-210w-33-9v",
    ],
  },
  {
    name: "Гибридный инвертор ИБП",
    canonicalSlug: "avtonomnyy-gibridnyy-invertor-ibp-1-2-kvt",
    memberSlugs: [
      "avtonomnyy-gibridnyy-invertor-ibp-1-2-kvt",
      "avtonomnyy-gibridnyy-invertor-ibp-3-6-kvt",
      "avtonomnyy-gibridnyy-invertor-ibp-6-5-kvt",
      "avtonomnyy-gibridnyy-invertor-ibp-12-kvt",
    ],
  },
  {
    name: "Система хранения энергии ESS",
    canonicalSlug: ESS_SLUG,
    memberSlugs: [
      "sistema-hraneniya-energii-ess-2-560-vt-ch-3-5-kvt",
      "sistema-hraneniya-energii-ess-5-120-vt-ch-6-2-kvt",
      "sistema-hraneniya-energii-ess-10-240-vt-ch-6-2-kvt",
    ],
  },
  {
    name: "Источники бесперебойного питания UPS",
    canonicalSlug: "sistema-hraneniya-energii-ess-1-280-vt-ch-600-vt",
    memberSlugs: [
      "sistema-hraneniya-energii-ess-1-280-vt-ch-600-vt",
      "sistema-hraneniya-energii-ess-2-560-vt-ch-1-200-vt",
    ],
  },
  {
    name: "AGM аккумулятор 12 В",
    canonicalSlug: "svintsovo-kislotnyy-germetichnyy-akkumulyator-65ah-12v",
    memberSlugs: [
      "svintsovo-kislotnyy-germetichnyy-akkumulyator-65ah-12v",
      "svintsovo-kislotnyy-germetichnyy-akkumulyator-70ah-12v",
      "svintsovo-kislotnyy-germetichnyy-akkumulyator-90ah-12v-2",
      "svintsovo-kislotnyy-germetichnyy-akkumulyator-100ah-12v-2",
      "svintsovo-kislotnyy-germetichnyy-akkumulyator-200ah-12v",
    ],
  },
  {
    name: "LiFePO4 аккумулятор NSR 51,2 В",
    canonicalSlug: "litiy-zhelezo-fosfatnyy-akkumulyator-nsr-51-2-v-100-a-ch",
    memberSlugs: [
      "litiy-zhelezo-fosfatnyy-akkumulyator-nsr-51-2-v-100-a-ch",
      "litiy-zhelezo-fosfatnyy-akkumulyator-nsr-51-2-v-200-a-ch",
    ],
  },
  {
    name: "LiFePO4 аккумулятор NSLFP 12,8 В",
    canonicalSlug: "litiy-zhelezo-fosfatnyy-akkumulyator-nslfp-12-8-v-100-a-ch",
    memberSlugs: [
      "litiy-zhelezo-fosfatnyy-akkumulyator-nslfp-12-8-v-100-a-ch",
      "litiy-zhelezo-fosfatnyy-akkumulyator-nslfp-12-8-v-200-a-ch",
    ],
  },
  {
    name: "POWERBANK",
    canonicalSlug: "vneshniy-akkumulyator-20000-mah-s-bystroy-zaryadkoy",
    memberSlugs: [
      "vneshniy-akkumulyator-20000-mah-s-bystroy-zaryadkoy",
      "vneshniy-akkumulyator-50000-mah-s-bystroy-zaryadkoy",
      "vneshniy-akkumulyator-60000-mah-s-bystroy-zaryadkoy",
    ],
  },
] satisfies readonly CatalogModelGroup[];

const groupsBySlug = new Map(catalogModelGroups.flatMap((group) => group.memberSlugs.map((slug) => [slug, group] as const)));

export function catalogModelForSlug(slug: string): CatalogModelGroup | undefined {
  return groupsBySlug.get(slug);
}
