import { Router, Routes } from '@angular/router';
import { About } from './components/about/about';
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';
import { Experience } from './components/experience/experience';
import { Navbar } from './components/navbar/navbar';
import { Resume } from './components/resume/resume';
import { Skills } from './components/skills/skills';
import { Home } from './components/home/home';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'about', component: About },
    { path: 'experience', component: Experience },
    { path: 'contact', component: Contact },
    { path: 'navbar', component: Navbar },
    { path: 'resume', component: Resume },
    { path: 'projects', component: Projects },
    { path: 'skills', component: Skills }


];
