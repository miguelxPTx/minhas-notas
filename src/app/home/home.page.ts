import { Component } from '@angular/core';
import { ModalController, AlertController } from '@ionic/angular';
import { Note, NoteStatus } from '../models/note';
import { NoteModalComponent } from '../components/note-modal/note-modal.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  segment: NoteStatus = 'TODO';

  notes: Note[] = [
    {
      id: 1,
      title: 'Levar o carro à inspeção',
      description: 'Levar o carro à inspeção',
      status: 'TODO',
      date: '2025-11-15',
      tags: 'casa, carro',
      priority: 'NORMAL',
    },
    {
      id: 2,
      title: 'Pagar a Meo',
      description: 'Pagar a Meo',
      status: 'DONE',
      date: '2025-10-30',
      tags: 'contas',
      priority: 'BAIXA',
    },
    {
      id: 3,
      title: 'Estudar para UC de Mobile',
      description: 'Estudar para UC de Mobile',
      status: 'TODO',
      date: '2025-11-20',
      tags: 'uni, estudo',
      priority: 'CRÍTICA',
    },
  ];

  constructor(
    private modalCtrl: ModalController,
    private alertCtrl: AlertController
  ) {}

  get filtered() {
    return this.notes.filter(n => n.status === this.segment);
  }

  async openNote(note?: Note) {
    const noteToEdit: Note = note
      ? { ...note }
      : {
          id: Date.now(),
          title: '',
          description: '',
          status: 'TODO',
          date: new Date().toISOString().substring(0, 10),
          tags: '',
          priority: 'BAIXA',
        };

    const modal = await this.modalCtrl.create({
      component: NoteModalComponent,
      componentProps: {
        note: noteToEdit,
        readOnly: false,
      },
    });

    await modal.present();

    const { role, data } = await modal.onDidDismiss();
    console.log('Modal fechado:', role, data);

    if (role === 'save' && data?.note) {
      const saved: Note = data.note;
      const idx = this.notes.findIndex(n => n.id === saved.id);
      if (idx >= 0) {
        this.notes[idx] = saved;        
        this.notes = [...this.notes];   
      } else {
        this.notes = [saved, ...this.notes]; 
      }
    }

    if (role === 'delete' && data?.id) {
      await this.confirmDelete(data.id);
    }
  }

  async confirmDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Apagar nota',
      message: 'Tens a certeza que queres apagar esta nota?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Apagar',
          role: 'confirm',
          handler: () => {
            this.notes = this.notes.filter(n => n.id !== id);
            console.log('Nota apagada:', id);
          },
        },
      ],
    });
    await alert.present();
  }
}
