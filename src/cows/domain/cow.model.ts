export class Cow {
    id: number;
    tagNumber: string;
    breed: string;
    age: number;
    healthStatus: string;
    entryDate: Date;

    constructor(
        id: number,
        tagNumber: string,
        breed: string,
        age: number,
        healthStatus: string,
        entryDate: Date,
    ) {
        this.id = id;
        this.tagNumber = tagNumber;
        this.breed = breed;
        this.age = age;
        this.healthStatus = healthStatus;
        this.entryDate = entryDate;
    }
}
