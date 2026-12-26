// Versioned reference data. The time limits themselves are calculated in deadlines.js.
// Informational baseline only; validate with counsel before launch.
window.RULES = {
  version:"0.2", reviewed:"December 2026",
  regimes:[
    {id:"GDPR",color:"#2475c6",sectors:["all"]},
    {id:"NIS2",color:"#dc8b24",sectors:["energy","transport","health","digital","public","manufacturing"]},
    {id:"DORA",color:"#d95150",sectors:["finance"]},
    {id:"AI Act",color:"#8756bc",sectors:["all"]}
  ],
  milestones:[
    {id:"gdpr33",regime:"GDPR",title:{en:"Notify supervisory authority",es:"Notificar a la autoridad de control"},authority:{en:"AEPD (Spain)",es:"AEPD (España)"},article:"GDPR Art. 33"},
    {id:"gdpr34",regime:"GDPR",title:{en:"Notify affected data subjects (if high risk)",es:"Notificar a las personas afectadas (si hay alto riesgo)"},authority:{en:"Affected data subjects",es:"Personas afectadas"},article:"GDPR Art. 34"},
    {id:"nis24",regime:"NIS2",title:{en:"Early warning",es:"Alerta temprana"},authority:{en:"National CSIRT / competent authority",es:"CSIRT nacional / autoridad competente"},article:"NIS2 Art. 23(4)(a)"},
    {id:"nis72",regime:"NIS2",title:{en:"Incident notification",es:"Notificación del incidente"},authority:{en:"National CSIRT / competent authority",es:"CSIRT nacional / autoridad competente"},article:"NIS2 Art. 23(4)(b)"},
    {id:"nisfinal",regime:"NIS2",title:{en:"Final report",es:"Informe final"},authority:{en:"National CSIRT / competent authority",es:"CSIRT nacional / autoridad competente"},article:"NIS2 Art. 23(4)(d)"},
    {id:"dora4",regime:"DORA",title:{en:"Initial notification",es:"Notificación inicial"},authority:{en:"Financial sector competent authority",es:"Autoridad competente del sector financiero"},article:"DORA Art. 19; Reg. 2025/301"},
    {id:"dora72",regime:"DORA",title:{en:"Intermediate report",es:"Informe intermedio"},authority:{en:"Financial sector competent authority",es:"Autoridad competente del sector financiero"},article:"DORA Art. 19; Reg. 2025/301"},
    {id:"dorafinal",regime:"DORA",title:{en:"Final report",es:"Informe final"},authority:{en:"Financial sector competent authority",es:"Autoridad competente del sector financiero"},article:"DORA Art. 19; Reg. 2025/301"},
    {id:"ai15",regime:"AI Act",title:{en:"Serious incident report",es:"Informe de incidente grave"},authority:{en:"Market surveillance authority",es:"Autoridad de vigilancia del mercado"},article:"AI Act Art. 73"}
  ],
  sectors:[
    {id:"finance",en:"Financial services / insurance",es:"Servicios financieros / seguros",regimes:["GDPR","DORA","AI Act"]},
    {id:"energy",en:"Energy",es:"Energía",regimes:["GDPR","NIS2","AI Act"]},
    {id:"transport",en:"Transport",es:"Transporte",regimes:["GDPR","NIS2","AI Act"]},
    {id:"health",en:"Health",es:"Sanidad",regimes:["GDPR","NIS2","AI Act"]},
    {id:"digital",en:"Digital infrastructure and providers",es:"Infraestructura y proveedores digitales",regimes:["GDPR","NIS2","AI Act"]},
    {id:"public",en:"Public administration",es:"Administración pública",regimes:["GDPR","NIS2","AI Act"]},
    {id:"manufacturing",en:"Manufacturing",es:"Industria manufacturera",regimes:["GDPR","NIS2","AI Act"]},
    {id:"other",en:"Retail / other",es:"Comercio minorista / otros",regimes:["GDPR","AI Act"]}
  ]
};
