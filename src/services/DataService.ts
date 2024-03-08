import { Database } from "firebase/database";
import Firebase from "./Firebase";
import { Firestore } from "firebase/firestore";

export interface IDataservice<T> {
    getAll(): Promise<T[]>;
    create(item:T): Promise<T>;
    update(item:T): Promise<T>,
    delete(key:string):void,
    deleteAll():void

}

abstract class Dataservice  {
    private firebase:Firebase;
    protected mainCollection: string;

    protected DB:Database;
    protected STORE:Firestore;

    constructor(mainCollection:string) {
        
        this.firebase = new Firebase();
        this.mainCollection = mainCollection;
        this.DB = this.firebase.db;
        this.STORE = this.firebase.store;
    }
}

export default Dataservice;
