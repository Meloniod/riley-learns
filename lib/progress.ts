import type { LearnerProgress } from "./types";
export const EMPTY_PROGRESS:LearnerProgress={completed:[],stars:0,bestTypingAccuracy:0,lastPlayed:null};
const STORAGE_KEY="riley-learns-progress-v1";
export function readProgress():LearnerProgress{if(typeof window==="undefined")return EMPTY_PROGRESS;try{const saved=window.localStorage.getItem(STORAGE_KEY);if(!saved)return EMPTY_PROGRESS;const parsed=JSON.parse(saved) as Partial<LearnerProgress>;return{completed:Array.isArray(parsed.completed)?parsed.completed:[],stars:typeof parsed.stars==="number"?parsed.stars:0,bestTypingAccuracy:typeof parsed.bestTypingAccuracy==="number"?parsed.bestTypingAccuracy:0,lastPlayed:typeof parsed.lastPlayed==="string"?parsed.lastPlayed:null}}catch{return EMPTY_PROGRESS}}
export function writeProgress(progress:LearnerProgress):void{if(typeof window!=="undefined")window.localStorage.setItem(STORAGE_KEY,JSON.stringify(progress))}
