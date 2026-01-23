import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DungeonGame } from './dungeon-game/dungeon-game';
import { CrunchyVsMonstersComponent } from './crunchy-vs-monsters/crunchy-vs-monsters';
import { KnifeGameComponent } from './knife-game/knife-game.component';
import { Menu } from './menu/menu';
import { BirdsWar } from './birds-war/birds-war';
import { Tower } from './tower/tower';
import { InfurBirds } from './infur-birds/infur-birds';
import { DropIt } from './drop-it/drop-it';
import { DropMerge } from './drop-merge/drop-merge';
import { Jewel } from './jewel/jewel';
import { Onet } from './onet/onet';
import { FootBallComponent } from './ball/component/football.component';
import { Admin } from './admin/admin';
export const routes: Routes = [
    { path: '', component: Menu }, // This is your button screen
    { path: 'dungeon', component: DungeonGame },
    { path: 'crunchy', component: CrunchyVsMonstersComponent },
    { path: 'ball', component: FootBallComponent },
    { path: 'knife', component: KnifeGameComponent },
    { path: 'birdswar', component: BirdsWar },
    { path: 'tower', component: Tower },
    { path: 'infuriated', component: InfurBirds },
    { path: 'dropit', component: DropIt },
    { path: 'dropnmerge', component: DropMerge },
    { path: 'jewelblock', component: Jewel },
    { path: 'onet', component: Onet },
    { path: 'admin', component: Admin },
];
