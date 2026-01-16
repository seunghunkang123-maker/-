import React from 'react';

export interface Section {
  id: string;
  title: string;
  icon?: React.ReactNode;
  content: SectionContent[];
}

export type ContentType = 'text' | 'list' | 'table' | 'feature-block' | 'stat-block';

export interface SectionContent {
  type: ContentType;
  heading?: string;
  body?: string;
  items?: string[]; // For lists
  tableData?: { headers: string[]; rows: string[][] }; // For tables
  features?: Feature[]; // For feature blocks
}

export interface Feature {
  name: string;
  description: string;
  tags?: string[];
  detailedContent?: SectionContent[];
}

export enum Tab {
  INTRO = 'intro',
  DIFF_5E = 'diff_5e',
  CREATION = 'creation',
  ANCESTRY = 'ancestry',
  CLASS = 'class',
  ARCHETYPES = 'archetypes',
  SKILLS = 'skills',
  EQUIPMENT = 'equipment',
  COMBAT = 'combat',
  MAGIC = 'magic',
  FEATS = 'feats',
}