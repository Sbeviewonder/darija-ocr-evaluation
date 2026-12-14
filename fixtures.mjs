const darijaFixtures = [
  {id:"ar-1", language:"Arabic script", text:"فين نلقى طوبيس؟", simulated:"فين نلقى طوبيس؟", label:"Transport", form:"clean"},
  {id:"ar-2", language:"Arabic script", text:"بغيت نقرا البرمجة", simulated:"بغيت نقرا البرمجة", label:"Study", form:"rotated"},
  {id:"ar-3", language:"Arabic script", text:"فين كاين الماكلة؟", simulated:"فين كاين الماكلة؟", label:"Food", form:"clean"},
  {id:"lat-1", language:"Latin transliteration", text:"fin nalqa tobis?", simulated:"fin nalqa tobis?", label:"Transport", form:"clean"},
  {id:"lat-2", language:"Latin transliteration", text:"bghit nqra lbarmaja", simulated:"bghit nqra lbarmaja", label:"Study", form:"rotated"},
  {id:"lat-3", language:"Latin transliteration", text:"fin kayna lmakla?", simulated:"fin kayna lmakIa?", label:"Food", form:"clean"}
];

function classifyDarija(text) {
  const value = text.toLowerCase();
  if (/طوبيس|tobis/u.test(value)) return "Transport";
  if (/البرمجة|lbarmaja/u.test(value)) return "Study";
  if (/الماكلة|lmakla/u.test(value)) return "Food";
  return "Uncategorized";
}

export { darijaFixtures, classifyDarija };
