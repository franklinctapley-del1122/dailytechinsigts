export const SITE_URL = "https://dailytechinsights.com";
export const SITE_NAME = "DailyTechInsights";
export const categories = [
 {slug:"reset-pairing",title:"Reset & Pairing",description:"Bluetooth pairing, connection drops, reset problems and earbuds that will not connect.",intro:"Troubleshoot pairing and reset problems with safe checks first. Reset gestures and indicator meanings vary by exact model and region."},
 {slug:"charging-battery",title:"Charging & Battery",description:"Charging cases, earbuds that will not charge, battery drain and power issues.",intro:"Check the charging path safely, from cable and power source to visible contacts. Never open or puncture a built-in battery."},
 {slug:"sound-mic",title:"Sound & Mic",description:"One-sided audio, low volume, microphone faults and connected-but-silent earbuds.",intro:"Diagnose sound problems through audio routing, app settings, fit, external cleanliness and Bluetooth connection checks."}
] as const;
export const brands = [
 {slug:"redmi",name:"Redmi",description:"Model-focused help for Redmi earbuds and wireless neckbands."},
 {slug:"realme",name:"Realme",description:"Pairing, charging and audio troubleshooting for Realme devices."},
 {slug:"soundcore",name:"Soundcore",description:"Practical fixes for Soundcore earbuds, cases and Bluetooth audio."},
 {slug:"audionic",name:"Audionic",description:"Troubleshooting guides for Audionic earbuds and neckbands."},
 {slug:"ronin",name:"Ronin",description:"Pairing, battery and sound guides for Ronin audio products."}
] as const;
export type CategorySlug=(typeof categories)[number]["slug"];
export type Guide={slug:string;category:CategorySlug;brand:string;model:string;title:string;description:string;query:string;intro:string;problem:"pairing"|"reset"|"charging"|"battery"|"sound"|"mic"|"volume";updated:string;status:"published"|"draft";related:string[]};
const rows:[string,CategorySlug,string,string,string,string,Guide["problem"],string[]][]=[
["redmi-buds-5-not-pairing","reset-pairing","Redmi","Buds 5","Redmi Buds 5 Not Pairing? 6 Checks to Try","redmi buds 5 not pairing","pairing",["redmi-buds-5-not-resetting","redmi-buds-5-one-earbud-not-connecting","soundcore-r50i-not-pairing"]],
["redmi-buds-5-not-resetting","reset-pairing","Redmi","Buds 5","Redmi Buds 5 Not Resetting? Checks Before You Try Again","redmi buds 5 not resetting","reset",["redmi-buds-5-not-pairing","redmi-buds-5-one-earbud-not-connecting"]],
["redmi-buds-5-one-earbud-not-connecting","reset-pairing","Redmi","Buds 5","Redmi Buds 5 One Earbud Not Connecting? 5 Checks","redmi buds 5 one earbud not connecting","pairing",["redmi-buds-5-not-pairing","redmi-buds-5-not-resetting","redmi-buds-5-not-charging"]],
["redmi-buds-5-not-charging","charging-battery","Redmi","Buds 5","Redmi Buds 5 Not Charging? 6 Checks to Try","redmi buds 5 not charging","charging",["redmi-buds-5-case-not-charging","redmi-buds-5-battery-draining-fast"]],
["redmi-buds-5-case-not-charging","charging-battery","Redmi","Buds 5","Redmi Buds 5 Case Not Charging? 5 Things to Check","redmi buds 5 case not charging","charging",["redmi-buds-5-not-charging","redmi-buds-5-battery-draining-fast"]],
["redmi-buds-5-battery-draining-fast","charging-battery","Redmi","Buds 5","Redmi Buds 5 Battery Draining Fast? 6 Checks","redmi buds 5 battery draining fast","battery",["redmi-buds-5-not-charging","redmi-buds-5-case-not-charging"]],
["redmi-buds-5-one-side-not-working","sound-mic","Redmi","Buds 5","Redmi Buds 5 One Side Not Working? 6 Checks","redmi buds 5 one side not working","sound",["redmi-buds-5-one-earbud-not-connecting","redmi-buds-5-connected-but-no-sound"]],
["redmi-buds-5-connected-but-no-sound","sound-mic","Redmi","Buds 5","Redmi Buds 5 Connected but No Sound? 5 Fixes","redmi buds 5 connected but no sound","sound",["redmi-buds-5-one-side-not-working","redmi-buds-5-low-volume"]],
["redmi-buds-5-microphone-not-working","sound-mic","Redmi","Buds 5","Redmi Buds 5 Microphone Not Working? 6 Checks","redmi buds 5 microphone not working","mic",["redmi-buds-5-connected-but-no-sound","redmi-buds-5-low-volume"]],
["redmi-buds-5-low-volume","sound-mic","Redmi","Buds 5","Redmi Buds 5 Low Volume? 6 Things to Check","redmi buds 5 low volume","volume",["redmi-buds-5-one-side-not-working","redmi-buds-5-connected-but-no-sound"]],
["redmi-sonicbass-wireless-earphones-2-microphone-not-working","sound-mic","Redmi","SonicBass Wireless Earphones 2","Redmi SonicBass Wireless Earphones 2 Microphone Not Working? 5 Checks","redmi sonicbass wireless earphones 2 microphone not working","mic",["redmi-sonicbass-wireless-earphones-2-not-charging","redmi-buds-5-microphone-not-working"]],
["redmi-sonicbass-wireless-earphones-2-not-charging","charging-battery","Redmi","SonicBass Wireless Earphones 2","Redmi SonicBass Wireless Earphones 2 Not Charging? 6 Checks","redmi sonicbass wireless earphones 2 not charging","charging",["redmi-buds-5-not-charging","redmi-sonicbass-wireless-earphones-2-microphone-not-working"]],
["soundcore-r50i-not-pairing","reset-pairing","Soundcore","R50i","Soundcore R50i Not Pairing? 6 Checks to Try","soundcore r50i not pairing","pairing",["soundcore-r50i-not-resetting","soundcore-r50i-one-side-not-working"]],
["soundcore-r50i-not-resetting","reset-pairing","Soundcore","R50i","Soundcore R50i Not Resetting? What to Check","soundcore r50i not resetting","reset",["soundcore-r50i-not-pairing","soundcore-r50i-not-charging"]],
["soundcore-r50i-not-charging","charging-battery","Soundcore","R50i","Soundcore R50i Not Charging? 6 Checks","soundcore r50i not charging","charging",["soundcore-r50i-not-pairing","redmi-buds-5-not-charging"]],
["soundcore-r50i-one-side-not-working","sound-mic","Soundcore","R50i","Soundcore R50i One Side Not Working? 6 Checks","soundcore r50i one side not working","sound",["soundcore-r50i-not-pairing","soundcore-r50i-not-charging"]],
["soundcore-a20i-connected-but-no-sound","sound-mic","Soundcore","A20i","Soundcore A20i Connected but No Sound? 5 Fixes","soundcore a20i connected but no sound","sound",["soundcore-r50i-one-side-not-working","redmi-buds-5-connected-but-no-sound"]]
];
export const guides:Guide[]=rows.map(([slug,category,brand,model,title,query,problem,related])=>({slug,category,brand,model,title,query,related,updated:"2026-12-29",status:"published",description:`Troubleshoot ${query} with safe checks for power, device settings, connection and the manufacturer's current instructions.`,intro:`If you are dealing with ${query}, begin with the low-risk checks below. Confirm the exact product variant and regional manual before using reset gestures, interpreting LED patterns or changing firmware.`,problem}));
export const publishedGuides=()=>guides.filter(g=>g.status==="published");
export const getCategory=(slug:string)=>categories.find(c=>c.slug===slug);
export const getBrand=(slug:string)=>brands.find(b=>b.slug===slug);
export const getGuide=(slug:string)=>publishedGuides().find(g=>g.slug===slug);
export const guidesForCategory=(slug:string)=>publishedGuides().filter(g=>g.category===slug);
export const guidesForBrand=(slug:string)=>{const b=getBrand(slug);return b?publishedGuides().filter(g=>g.brand.toLowerCase()===b.name.toLowerCase()):[];};
