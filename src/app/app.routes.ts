import { Routes } from '@angular/router';
import { WorkSummary } from '../components/work-summary/work-summary';
import { WorkExperience } from '../components/work-experience/work-experience';
import { TechSkills } from '../components/tech-skills/tech-skills';
import { References } from '../components/references/references';
import { ContactInfo } from '../components/contact-info/contact-info';

export const routes: Routes = [
    {
        path: 'summary',
        component: WorkSummary,
    },
    {
        path: 'experience',
        component: WorkExperience,
    },
    {
        path: 'tech-skills',
        component: TechSkills,
    },
    {
        path: 'references',
        component: References,
    },
    {
        path: 'contact',
        component: ContactInfo,
    }
];
