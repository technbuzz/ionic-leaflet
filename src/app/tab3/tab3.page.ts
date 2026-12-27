import { Component, ChangeDetectionStrategy } from '@angular/core';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';

@Component({
    selector: 'app-tab3',
    templateUrl: 'tab3.page.html',
    styleUrls: ['tab3.page.scss'],
    imports: [IonTitle, IonToolbar, IonHeader, IonContent, ExploreContainerComponent],
    changeDetection: ChangeDetectionStrategy.Eager,
})
export class Tab3Page {

  constructor() {}

}
