import { Component, ChangeDetectionStrategy } from '@angular/core';
import { IonLabel, IonTabBar, IonTabButton, IonTabs } from '@ionic/angular';

@Component({
    selector: 'app-tabs',
    templateUrl: 'tabs.page.html',
    imports: [IonTabBar, IonTabs, IonTabButton, IonLabel],
    styleUrls: ['tabs.page.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class TabsPage {

  constructor() {
    console.info('i am loadted TabsPage')
  }

}
