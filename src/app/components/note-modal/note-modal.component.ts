import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Note, NotePriority, NoteStatus } from '../../models/note';

@Component({
  selector: 'app-note-modal',
  templateUrl: './note-modal.component.html',
  styleUrls: ['./note-modal.component.scss'],
  standalone: false,
})
export class NoteModalComponent {
  @Input() note!: Note;
  @Input() readOnly = false;

  priorities: NotePriority[] = ['BAIXA', 'NORMAL', 'CRÍTICA'];
  statuses: NoteStatus[] = ['TODO', 'DONE'];

  constructor(private modalCtrl: ModalController) {}

  close() {
    this.modalCtrl.dismiss();
  }

  save() {
    this.modalCtrl.dismiss({ note: this.note }, 'save');
  }

  delete() {
    this.modalCtrl.dismiss({ id: this.note.id }, 'delete');
  }
}
