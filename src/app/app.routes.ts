import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Contatti } from './components/contatti/contatti';
import { Safeguarding } from './components/safeguarding/safeguarding';
import { ProShop } from './components/pro-shop/pro-shop';
import { NuotoLibero } from './components/nuoto-libero/nuoto-libero';
import { CorsiDiNuoto } from './components/corsi-di-nuoto/corsi-di-nuoto';
import { Acquafitness } from './components/acquafitness/acquafitness';
import { AcquaPerGestanti } from './components/acqua-per-gestanti/acqua-per-gestanti';
import { SalaPesi } from './components/sala-pesi/sala-pesi';
import { Fitness } from './components/fitness/fitness';
import { AreaWellness } from './components/area-wellness/area-wellness';
import { EsteticaAvanzata } from './components/estetica-avanzata/estetica-avanzata';
import { AttivitaEstive } from './components/attivita-estive/attivita-estive';
import { CentriEstivi } from './components/centri-estivi/centri-estivi';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'contatti', component: Contatti},
    {path: 'safeguarding', component: Safeguarding},
    {path: 'pro-shop', component: ProShop},
    {path: 'nuoto-libero', component: NuotoLibero},
    {path: 'corsi-di-nuoto', component: CorsiDiNuoto},
    {path: 'acquafitness', component: Acquafitness},
    {path: 'dolce-acqua-per-gestanti', component: AcquaPerGestanti},
    {path: 'sala-pesi', component: SalaPesi},
    {path: 'fitness', component: Fitness},
    {path: 'area-wellness', component: AreaWellness},
    {path: 'estetica-avanzata', component: EsteticaAvanzata},
    {path: 'attivita-estive', component: AttivitaEstive},
    {path: 'centri-estivi', component: CentriEstivi}
];
