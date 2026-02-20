import { Injectable } from '@angular/core';



export interface ContactLink {
  id: number;
  name: string;
  url: string;
}

export interface PersonSummary {
  id: number;
  firstName: string;
  lastName: string;
  profession: string;
  location: string;
  active: boolean;
  contactLinks: ContactLink[];
  projectCount: number;
}
export interface PersonDetail {
  id: number;
  firstName: string;
  lastName: string;
  profession: string;
  bio: string;
  active: boolean;
  contactLinks: {
    id: number;
    name: string;
    url: string;
  }[];
}