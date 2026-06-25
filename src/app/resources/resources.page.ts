import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
  IonItem, IonLabel, IonIcon, IonFab, IonFabButton, IonModal,
  IonInput, IonButton, IonSearchbar, IonSegment, IonSegmentButton
} from '@ionic/angular/standalone';
import { ResourceService, Resource } from '../services/resource.service';
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { addIcons } from 'ionicons';
import { 
  addOutline, linkOutline, documentTextOutline, 
  chevronBackOutline, trashOutline, openOutline, folderOutline,
  closeOutline, textOutline, schoolOutline, globeOutline,
  cloudUploadOutline, folderOpenOutline, saveOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-resources',
  templateUrl: './resources.page.html',
  styleUrls: ['./resources.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons, IonBackButton,
    IonItem, IonLabel, IonIcon, IonFab, IonFabButton, IonModal,
    IonInput, IonButton, IonSearchbar, IonSegment, IonSegmentButton,
    CommonModule, FormsModule
  ]
})
export class ResourcesPage implements OnInit {
  @ViewChild('fileInput') fileInputRef!: ElementRef<HTMLInputElement>;

  resources: Resource[] = [];
  filteredResources: Resource[] = [];
  searchQuery = '';
  isModalOpen = false;

  newResource = {
    title: '',
    subject: '',
    type: 'link' as 'link' | 'file',
    url: ''
  };

  subjects: string[] = [];
  selectedFileBase64: string | null = null;
  selectedFileName: string = '';

  constructor(private resourceService: ResourceService) {
    addIcons({ 
      addOutline, linkOutline, documentTextOutline, 
      chevronBackOutline, trashOutline, openOutline, folderOutline,
      closeOutline, textOutline, schoolOutline, globeOutline,
      cloudUploadOutline, folderOpenOutline, saveOutline
    });
  }

  ngOnInit() {
    this.loadResources();
  }

  ionViewWillEnter() {
    this.loadResources();
  }

  loadResources() {
    this.resources = this.resourceService.getResources();
    this.extractSubjects();
    this.filterResources();
  }

  extractSubjects() {
    const subs = this.resources.map(r => r.subject);
    this.subjects = [...new Set(subs)].sort();
  }

  filterResources() {
    if (!this.searchQuery.trim()) {
      this.filteredResources = this.resources;
    } else {
      const q = this.searchQuery.toLowerCase();
      this.filteredResources = this.resources.filter(r => 
        r.title.toLowerCase().includes(q) || r.subject.toLowerCase().includes(q)
      );
    }
  }

  onSearch(event: any) {
    this.searchQuery = event.detail.value;
    this.filterResources();
  }

  setOpen(isOpen: boolean) {
    this.isModalOpen = isOpen;
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFileName = file.name;
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = (reader.result as string).split(',')[1];
        this.selectedFileBase64 = base64String;
      };
      reader.readAsDataURL(file);
    }
  }

  async saveResource() {
    if (!this.newResource.title || !this.newResource.subject) {
      alert("Veuillez remplir le titre et la matière !");
      return;
    }

    if (this.newResource.type === 'link' && !this.newResource.url) {
      alert("Veuillez saisir une URL !");
      return;
    }

    if (this.newResource.type === 'file') {
      if (!this.selectedFileBase64) {
        alert("Veuillez sélectionner un fichier PDF !");
        return;
      }

      try {
        const fileName = `resource_${Date.now()}.pdf`;
        
        if (Capacitor.isNativePlatform()) {
           const result = await Filesystem.writeFile({
             path: fileName,
             data: this.selectedFileBase64,
             directory: Directory.Data
           });
           this.newResource.url = result.uri;
        } else {
           this.newResource.url = `data:application/pdf;base64,${this.selectedFileBase64}`;
        }
      } catch (e) {
        alert("Erreur lors de la sauvegarde du fichier.");
        console.error(e);
        return;
      }
    }

    this.resourceService.addResource(this.newResource);
    this.newResource = { title: '', subject: '', type: 'link', url: '' };
    this.selectedFileBase64 = null;
    this.selectedFileName = '';
    this.setOpen(false);
    this.loadResources();
  }

  deleteResource(id: number) {
    if (confirm('Voulez-vous supprimer cette ressource ?')) {
      this.resourceService.deleteResource(id);
      this.loadResources();
    }
  }

  async openResource(resource: Resource) {
    if (resource.type === 'link') {
      window.open(resource.url, '_blank');
    } else if (resource.type === 'file') {
      if (Capacitor.isNativePlatform()) {
        try {
          await Share.share({
            title: resource.title,
            url: resource.url,
            dialogTitle: 'Ouvrir avec'
          });
        } catch (e) {
          console.error("Erreur d'ouverture", e);
        }
      } else {
        window.open(resource.url, '_blank');
      }
    }
  }
}
