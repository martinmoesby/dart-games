import { set,  ref, get, query } from "firebase/database";
import { IBermudaGameState } from "../bermuda/state/state";
import Dataservice, { IDataservice } from "./DataService";
import { Guid } from "guid-typescript";


export class BermudaService extends Dataservice implements IDataservice<IBermudaGameState> {

    getAll(): Promise<IBermudaGameState[]> {
        throw new Error("Method not implemented.");
    }
    async create(item: IBermudaGameState): Promise<IBermudaGameState> {
        const sessionId = Guid.create().toString();
        const dbRef = ref(this.DB,`/${this.mainCollection}/bermuda/${new Date().toDateString()}/${sessionId}`);

        await set(dbRef,item)
        .then(() => {
            console.log("Game saved");
            return item;
        })
        .catch((error: string | undefined) => {
            console.log(error);
            throw new Error(error);
        });

        return item;
    }
    update(item: IBermudaGameState): Promise<IBermudaGameState> {
        throw new Error("Method not implemented.");
    }
    delete(key: string): void {
        throw new Error("Method not implemented.");
    }
    deleteAll(): void {
        throw new Error("Method not implemented.");
    }
    
}