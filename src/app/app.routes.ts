import { Routes } from '@angular/router';
import { Profile } from '../Components/profile/profile';
import { People } from '../Components/people/people';


export const routes: Routes = [
        {path : "", redirectTo : "people",pathMatch : 'full'},

    {path : "people", component : People},
        {path : "people/:id", component : Profile}
];
