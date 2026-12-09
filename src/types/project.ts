export interface Project {
  _id?: string;
  title: string;
  description: string;
  appType?: 'web' | 'mobile';
  appUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  githubUrl?: string;
  tags?: string[];
  // Optional showcase fields (featured, code-defined projects)
  role?: string;
  status?: string;
  image?: string;
  accent?: string;
  highlights?: string[];
  comingSoon?: ('appstore' | 'playstore')[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ProjectFormData {
  title: string;
  description: string;
  appType?: 'web' | 'mobile';
  appUrl?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  githubUrl?: string;
  tags?: string[];
}

