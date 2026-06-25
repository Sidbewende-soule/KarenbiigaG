import { Injectable } from '@angular/core';

export interface Resource {
  id: number;
  title: string;
  subject: string;
  type: 'link' | 'file';
  url: string;
  dateAdded: string;
}

@Injectable({
  providedIn: 'root'
})
export class ResourceService {
  private storageKey = 'study_resources';
  private nextId = 1;

  constructor() {
    const resources = this.getResources();
    if (resources.length > 0) {
      this.nextId = Math.max(...resources.map(r => r.id)) + 1;
    }
  }

  getResources(): Resource[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) as Resource[] : [];
  }

  addResource(resource: Omit<Resource, 'id' | 'dateAdded'>) {
    const resources = this.getResources();
    const newResource: Resource = { 
      id: this.nextId++, 
      dateAdded: new Date().toISOString(),
      ...resource 
    };
    resources.push(newResource);
    localStorage.setItem(this.storageKey, JSON.stringify(resources));
  }

  deleteResource(id: number) {
    let resources = this.getResources();
    resources = resources.filter(r => r.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(resources));
  }
}
