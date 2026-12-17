export type AgeBand = "5-7" | "8-10" | "11-14";
export type ActivityKind = "typing" | "quiz" | "matching";
export type SkillArea = "Typing" | "Computer basics" | "Digital creativity" | "Online safety" | "Media literacy" | "AI & coding";
export interface Activity { id:string; title:string; description:string; skill:SkillArea; kind:ActivityKind; level:number; minutes:number; ages:AgeBand[]; badge:string }
export interface Journey {id:string;title:string;description:string;icon:string;skills:string[];activityIds:string[];minutes:number;ages:AgeBand[]}
export interface LearnerProgress { completed:string[]; stars:number; bestTypingAccuracy:number; lastPlayed:string|null }
