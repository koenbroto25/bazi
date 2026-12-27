import { calculateBaziChart } from "@openfate/bazi-engine";
import { astro } from "iztro";
import { getIztroTimeIndex, getBoundaryWarning } from "./validation.js";

export const FEATURE_SCHEMA_VERSION = "CHART_FEATURES_V1";

export const ENGINE_VERSIONS = Object.freeze({
  bazi: "@openfate/bazi-engine@2.2.0",
  ziwei: "iztro@2.7.1"
});

export const CONVENTION_PROFILES = Object.freeze({
  bazi: "BAZI_IANA_CIVIL_ZI23_V2",
  ziwei: "ZIWEI_IZTRO_LOCAL_WALLCLOCK_FORWARD_V2"
});

const ELEMENTS = ["wood", "fire", "earth", "metal", "water"];
const GODS = ["比肩", "劫财", "食神", "伤官", "偏财", "正财", "七杀", "正官", "偏印", "正印"];

function emptyCounts(keys) {
  return Object.fromEntries(keys.map((key) => [key, 0]));
}

function summarizeBazi(chart) {
  const pillarNames = ["year", "month", "day", "hour"];
  const pillars = {};
  const visibleElementCounts = emptyCounts(ELEMENTS);
  const hiddenElementCounts = emptyCounts(ELEMENTS);
  const tenGodCounts = emptyCounts(GODS);

  for (const key of pillarNames) {
    const pillar = chart.pillars[key];
    if (!pillar) {
      pillars[key] = null;
      continue;
    }
    visibleElementCounts[pillar.element] = (visibleElementCounts[pillar.element] ?? 0) + 1;
    if (pillar.stemTenGod && tenGodCounts[pillar.stemTenGod] !== undefined) {
      tenGodCounts[pillar.stemTenGod] += 1;
    }
    const hiddenStems = (pillar.hiddenStems ?? []).map((hidden) => {
      hiddenElementCounts[hidden.element] = (hiddenElementCounts[hidden.element] ?? 0) + 1;
      if (hidden.tenGod && tenGodCounts[hidden.tenGod] !== undefined) tenGodCounts[hidden.tenGod] += 1;
      return {
        stem: hidden.stem,
        element: hidden.element,
        polarity: hidden.polarity,
        tenGod: hidden.tenGod,
        isMain: hidden.isMain
      };
    });
    pillars[key] = {
      stem: pillar.stem,
      branch: pillar.branch,
      ganZhi: pillar.ganZhi,
      stemElement: pillar.element,
      branchElement: pillar.branchElement,
      stemPolarity: pillar.stemPolarity,
      stemTenGod: pillar.stemTenGod,
      hiddenStems,
      naYin: pillar.naYin,
      growthStage: pillar.growthStage
    };
  }

  return {
    pillars,
    dayMaster: {
      stem: chart.dayMaster.char,
      element: chart.dayMaster.element,
      polarity: chart.dayMaster.polarity
    },
    visibleElementCounts,
    hiddenElementCounts,
    tenGodCounts,
    daYun: {
      cycles: chart.daYun.cycles.map((cycle) => ({
        index: cycle.index,
        ganZhi: cycle.ganZhi,
        stem: cycle.stem,
        branch: cycle.branch,
        startYear: cycle.startYear,
        endYear: cycle.endYear,
        startAge: cycle.startAge,
        endAge: cycle.endAge,
        stemTenGod: cycle.stemTenGod,
        branchTenGod: cycle.branchTenGod
      })),
      isForward: chart.daYun.isForward,
      startYear: chart.daYun.startYear,
      startAge: chart.daYun.startAge,
      startDate: chart.daYun.startDate,
      timing: chart.daYun.timing ?? null
    },
    branchInteractions: chart.interactions.map((interaction) => ({
      id: interaction.id,
      type: interaction.type,
      branches: interaction.branches,
      pillars: interaction.pillars,
      transformationStatus: interaction.transformationStatus
    })),
    calendar: chart.calendar,
    solarTimeInfo: chart.solarTimeInfo,
    metadata: chart.metadata
  };
}

function starFeature(star) {
  return {
    name: star.name,
    type: star.type,
    brightness: star.brightness ?? null,
    mutagen: star.mutagen ?? null
  };
}

function summarizeZiwei(astrolabe) {
  const palaces = astrolabe.palaces.map((palace) => {
    const plain = palace.toJSON();
    return {
      index: plain.index,
      name: plain.name,
      isBodyPalace: plain.isBodyPalace,
      earthlyBranch: plain.earthlyBranch,
      heavenlyStem: plain.heavenlyStem,
      decadal: plain.decadal,
      majorStars: (plain.majorStars ?? []).map(starFeature),
      minorStars: (plain.minorStars ?? []).map(starFeature),
      adjectiveStars: (plain.adjectiveStars ?? []).map(starFeature)
    };
  });
  const transformations = [];
  for (const palace of palaces) {
    for (const group of ["majorStars", "minorStars", "adjectiveStars"]) {
      for (const star of palace[group]) {
        if (star.mutagen) transformations.push({
          palace: palace.name,
          star: star.name,
          transformation: star.mutagen,
          starType: star.type
        });
      }
    }
  }
  return {
    solarDate: astrolabe.solarDate,
    lunarDate: astrolabe.lunarDate,
    time: astrolabe.time,
    timeRange: astrolabe.timeRange,
    mingGongBranch: astrolabe.earthlyBranchOfSoulPalace,
    shenGongBranch: astrolabe.earthlyBranchOfBodyPalace,
    soulStar: astrolabe.soul,
    bodyStar: astrolabe.body,
    fiveElementsBureau: astrolabe.fiveElementsClass,
    palaces,
    birthTransformations: transformations
  };
}

function calculateBaziFeatures(birthData) {
  const [year, month, day] = birthData.date.split("-").map(Number);
  const [hour, minute] = birthData.time.split(":").map(Number);
  const chart = calculateBaziChart({
    year, month, day, hour, minute,
    gender: birthData.gender,
    timezoneId: birthData.timezone,
    enableTrueSolarTime: false,
    dayBoundaryMode: "ZI_HOUR_23",
    daYunTimingVersion: "DAYUN_SECOND_V2"
  });
  return summarizeBazi(chart);
}

function calculateZiweiFeatures(birthData) {
  const timeIndex = getIztroTimeIndex(birthData.time);
  const chart = astro.withOptions({
    type: "solar",
    dateStr: birthData.date,
    timeIndex,
    gender: birthData.gender,
    fixLeap: true,
    language: "zh-CN",
    config: {
      yearDivide: "normal",
      horoscopeDivide: "normal",
      ageDivide: "normal",
      dayDivide: "forward",
      algorithm: "default"
    }
  });
  return summarizeZiwei(chart);
}

function runEngine(calculator, birthData) {
  try {
    return { status: "calculated", features: calculator(birthData) };
  } catch {
    // A failure in one chart engine must not erase the other engine's result.
    return { status: "failed", features: null };
  }
}

export function calculateCharts(
  birthData,
  {
    baziCalculator = calculateBaziFeatures,
    ziweiCalculator = calculateZiweiFeatures
  } = {}
) {
  const bazi = runEngine(baziCalculator, birthData);
  const ziwei = runEngine(ziweiCalculator, birthData);
  return {
    featureSchemaVersion: FEATURE_SCHEMA_VERSION,
    engineVersions: ENGINE_VERSIONS,
    conventionProfiles: CONVENTION_PROFILES,
    timeQuality: { ...getBoundaryWarning(birthData.time), timezone: birthData.timezone, locationTimezoneSource: birthData.locationTimezoneSource, utcInstant: birthData.utcInstant, utcOffsetMinutes: birthData.utcOffsetMinutes, normalizationVersion: birthData.normalizationVersion, timezoneDatabase: birthData.timezoneDatabase },
    engineStatus: { bazi: bazi.status, ziwei: ziwei.status },
    bazi: bazi.features,
    ziwei: ziwei.features
  };
}
