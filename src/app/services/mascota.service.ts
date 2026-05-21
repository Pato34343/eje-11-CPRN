import { Injectable } from '@angular/core';
import { MascotaModel } from '../models/mascota.model';

@Injectable({
    providedIn: 'root',
})
export class MascotaService {

    mascotas: MascotaModel[] = [];
    idContador = 0;

    constructor() {
        this.mascotas = [
            { id: 1, nombre: "Pedro", edad: 123 },
            { id: 2, nombre: "Alberto", edad: 20 },
            { id: 3, nombre: "Pluto", edad: 61 }
        ]
        this.idContador = 3;
    }

    save(mascotaNueva: MascotaModel) {
        mascotaNueva.id = ++this.idContador  // primero incrementa, luego asigna
        this.mascotas.push(mascotaNueva)
    }

    findOneById(id: number): MascotaModel | undefined {
        return this.mascotas.find(mascota => mascota.id === id)
    }

    update(mascota: MascotaModel) {
        const masc = this.findOneById(mascota.id)
        if (masc) {
            masc.nombre = mascota.nombre
            masc.edad = mascota.edad
        }
    }

    findAll() {
        return this.mascotas;
    }

    delete(id: number) {
        this.mascotas = this.mascotas.filter(mascota => mascota.id !== id);
    }

}