import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DungeonGame } from './dungeon-game/dungeon-game';
import { CrunchyVsMonstersComponent } from './crunchy-vs-monsters/crunchy-vs-monsters';
import { FootBallComponent } from './football-game';
import { KnifeGameComponent } from './knife-game/knife-game.component';
import { Menu } from './menu/menu';
import { BirdsWar } from './birds-war/birds-war';
import { Tower } from './tower/tower';
import { InfurBirds } from './infur-birds/infur-birds';
import { DropIt } from './drop-it/drop-it';

export const routes: Routes = [
    { path: '', redirectTo: '/menu', pathMatch: 'full' },
    { path: 'menu', component: Menu }, // This is your button screen
    { path: 'dungeon', component: DungeonGame },
    { path: 'crunchy-vs-monsters', component: CrunchyVsMonstersComponent },
    { path: 'football', component: FootBallComponent },
    { path: 'knife', component: KnifeGameComponent },
    { path: 'birds-war', component: BirdsWar },
    { path: 'tower', component: Tower },
    { path: 'infur-birds', component: InfurBirds },
    { path: 'drop-it', component: DropIt },
];
