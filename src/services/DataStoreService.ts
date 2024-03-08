import { addDoc, collection } from "firebase/firestore";
import Dataservice from "./DataService";

export class DataStoreService extends Dataservice {

    private rootCollection:string;

    constructor(rootCollection:string, mainCollection:string) {
        super(mainCollection);
        this.rootCollection = rootCollection;
    }

    add = async (data:any):Promise<string> => {

        const collectionPath = `${this.mainCollection}/${this.rootCollection}/${new Date().toDateString()}`;
        const saveInCollection = collection(this.STORE,collectionPath);

        const docId = await addDoc(saveInCollection,data)
        .then(ref => {
            return ref.id;

        }).catch(error => {
            throw new Error("Error when adding data ", { cause: error });
        });

        return docId;
        // try {

        // } 
        // catch( e ) {

        //     throw new Error("Error when adding data ", { cause: e }); 
        // }

    }

}

