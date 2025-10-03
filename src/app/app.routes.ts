import { Routes } from '@angular/router';
import { InicioComponent } from './componentes/inicio/inicio.component';
import { SobreMiComponent } from './componentes/sobre-mi/sobre-mi.component';
import { MisHabilidadesComponent } from './componentes/mis-habilidades/mis-habilidades.component';

export const routes: Routes = [

    {path: 'inicio', component: InicioComponent },
    {path: 'sobre-mi' , component: SobreMiComponent},
    {path: 'mis-habilidades' , component: MisHabilidadesComponent},
];
