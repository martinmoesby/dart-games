import { addDoc, collection } from "firebase/firestore";
import Dataservice from "./DataService";
// import { Guid } from "guid-typescript";



export class DataStoreService extends Dataservice {

    private rootCollection:string;

    constructor(rootCollection:string, mainCollection:string) {
        super(mainCollection);
        this.rootCollection = rootCollection;
    }

    add = async (data:any):Promise<string> => {

        const collectionPath = `${this.mainCollection}/${this.rootCollection}/${new Date().toDateString()}/`;
        const saveInCollection = collection(this.STORE,collectionPath);

        // const SessionId = Guid.create().toString();

        // const documentToStore = {

        // }

        
        console.log("Saving data:", data);
        const docId = await addDoc(saveInCollection,{...data})
        .then(ref => {
            console.log("Received reference:",ref);
            return ref.id;

        }).catch(error => {
            console.log("Error:",error);
            throw new Error("Error when adding data ", { cause: error });
        })
        ;

        return docId;
        // try {

        // } 
        // catch( e ) {

        //     throw new Error("Error when adding data ", { cause: e }); 
        // }

    }

}

