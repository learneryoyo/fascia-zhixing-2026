/* data/index —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { regions, regionById, regionName } = __M["data/regions"];
  const { structures, structureById, structuresByRegion } = __M["data/structures"];
  const { sources, sourceById, licenseLabel, verificationLabel, claimTypeLabel, claimScopeLabel, evidenceLabel = {} } = __M["data/sources"];
  const { articles, articleById, articlesByRegion } = __M["data/articles"];
  const { exercises, exerciseById, exercisesByRegion, exerciseDuration } = __M["data/exercises"];
  const { programs, programById, programDuration } = __M["data/programs"];
  const { qaEntries, qaById } = __M["data/qa"];
  const { wuxingElements, wuxingById, relationEdges, edgesByType, yinyangConcepts, yinyangPairs, seasonTopics, seasonById, solarTerms, practiceVersions, practiceById, cultureTags } = __M["data/culture"];
  const { lines = [], lineById = (id) => lines.find((line) => line.id === id) } = __M["data/lines"] || {};
  const posture = __M["data/posture"] || {};
  const { jingjinLines = [], jingjinGroups = [], jingjinTemplate = [], jingjinById = () => undefined, jingjinNote = "" } = __M["data/jingjin"] || {};
  const { commentaryCases = [], commentaryCaseById = () => undefined } = __M["data/commentary-cases"] || {};
  const { classicLayers = [], classicLayerLabel = () => "" } = __M["data/sources"];

const ALL_GOALS = ["\u6D3B\u52A8\u5EA6", "\u653E\u677E", "\u7A33\u5B9A", "\u529B\u91CF", "\u52A8\u4F5C\u5B66\u4E60"];
const ALL_EQUIPMENT = ["\u65E0\u5668\u68B0", "\u5899\u9762", "\u95E8\u6846", "\u57AB\u5B50"];
const ALL_DIFFICULTIES = ["\u5165\u95E8", "\u8FDB\u9636"];
const ALL_ARTICLE_TYPES = ["\u4E13\u9898", "\u6982\u5FF5", "\u7814\u7A76\u89E3\u8BFB", "\u64CD\u4F5C\u6307\u5357"];

  __M["data/index"] = { ALL_ARTICLE_TYPES, ALL_DIFFICULTIES, ALL_EQUIPMENT, ALL_GOALS, articleById, articles, articlesByRegion, claimScopeLabel, claimTypeLabel, classicLayerLabel, classicLayers, commentaryCaseById, commentaryCases, evidenceLabel, jingjinById, jingjinGroups, jingjinLines, jingjinNote, jingjinTemplate, lines, lineById, cultureTags, edgesByType, exerciseById, exerciseDuration, exercises, exercisesByRegion, fasciaMyths: posture.fasciaMyths || [], gunZones: posture.gunZones || [], licenseLabel, postureById: posture.postureById || (() => undefined), postureProfiles: posture.postureProfiles || [], practiceById, practiceVersions, programById, programDuration, programs, qaById, qaEntries, regionById, regionName, regions, relationEdges, retestAfter: posture.retestAfter || [], retestBefore: posture.retestBefore || [], retestForRegion: posture.retestForRegion, retestMetrics: posture.retestMetrics || [], seasonById, seasonTopics, solarTerms, sourceById, sources, structureById, structures, structuresByRegion, verificationLabel, wuxingById, wuxingElements, yinyangConcepts, yinyangPairs };
})();
