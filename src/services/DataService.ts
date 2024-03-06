// import { push, remove, update, child, get, set, getDatabase, Database, DatabaseReference, ref } from "firebase/database";
// import database, { config }  from "./Firebase";
import { set, getDatabase, ref, Database, get, query } from "firebase/database";
// import { config }  from "./Firebase";

import { IFive0OneGameState } from "../501/state/state";
// import { IBermudaGameState } from '../bermuda/state/state';
// import { IMickeyMouseGameState } from '../MickeyMouse/state/state';
import { FirebaseApp, FirebaseOptions, getApp, getApps, initializeApp } from "firebase/app";

interface IDataservice<T> {
    getAll(): Promise<T[]>;
    create(item:T): Promise<T>;
    update(item:T): Promise<T>,
    delete(key:string):void,
    deleteAll():void

}

export interface IX01GameStatesByDate {
    Date: Date;
    X01Games: IFive0OneGameState[]
}
//implements IDataservice<IFive0OneGameState>

const config:FirebaseOptions = {
    apiKey: "AIzaSyAyJjEmBjwNBj0Yiu0o27_ZyyFo8_-aGCo",
    authDomain: "dartgames-b6c6d.firebaseapp.com",
    projectId: "dartgames-b6c6d",
    storageBucket: "dartgames-b6c6d.appspot.com",
    messagingSenderId: "731638482125",
    appId: "1:731638482125:web:54c23413b094269f975584"
}

class Dataservice  {
    app: FirebaseApp;
    db : Database;
    bucketId: string;

    constructor(bucketId:string) {
        
        this.bucketId = bucketId;
        if (!getApps().length)
            this.app = initializeApp(config);
        else 
            this.app = getApp();

        this.db = getDatabase(this.app,'https://dartgames-b6c6d-default-rtdb.europe-west1.firebasedatabase.app');
    }
}

export class Five0OneService extends Dataservice implements IDataservice<IFive0OneGameState> {

    async create(item: IFive0OneGameState): Promise<IFive0OneGameState> {

        const dbRef = ref(this.db,`/${this.bucketId}/five0onegames/${new Date().toDateString()}/${item.sessionId}`);

        await set(dbRef,item)
        .then(() => {
            console.log("Game saved");
            return item;
        })
        .catch(error => {
            console.log(error);
            throw new Error(error);
        });

        return item;
    }

    async getAll(): Promise<IFive0OneGameState[]> {

        const dbRef = ref(this.db,`/${this.bucketId}/five0onegames/`);
        
        const x01gamesSnapshot = await get(query(dbRef)).then(result => {
            return result.toJSON() as IX01GameStatesByDate[];
        });

        let snapshot:IFive0OneGameState[] = []; 
        
        x01gamesSnapshot.forEach(item => {
            let games:IFive0OneGameState[] = [];
            games = item.X01Games.map(game => {
                return game;
            });

            games.forEach(i=> {
                snapshot.push(i);
            });
        });
        return snapshot as IFive0OneGameState[];

        // onValue(query(dbRef), snapshot => {
        //     console.log(snapshot.val());
        // });

    }

    async getAllByDate(): Promise<IX01GameStatesByDate[]|null> {

        const dbRef = ref(this.db,`/${this.bucketId}/five0onegames/`);
        
        const x01gamesSnapshot :IX01GameStatesByDate[] = [];
        
        await get(query(dbRef)).then(result => {

            result.forEach((item) => {

               const currentItem = item.val() as IX01GameStatesByDate;
                
               x01gamesSnapshot.push(currentItem);

            });
            // const data = result.toJSON() as IX01GameStatesByDate[];
            // console.log(data);
            // return data;
        });

        console.log(x01gamesSnapshot);

        return x01gamesSnapshot;

    }
    update(item: IFive0OneGameState): Promise<IFive0OneGameState> {
        throw new Error("Method not implemented.");
    }
    delete(key: string): void {
        throw new Error("Method not implemented.");
    }
    deleteAll(): void {
        throw new Error("Method not implemented.");
    }
    
}


// export class Five0OneDataservice  {

    // private app: FirebaseApp;
    // private db : Database;
    // private ref : DatabaseReference;

    // constructor() {
    //     this.app = initializeApp(config);
    //     this.db = getDatabase();
    //     this.ref = ref(this.db,"/five0onegames").ref;

    // }


    // const getAll() : IFive0OneGameState[] =>  {
    //     const data = this.ref.
    //     const result:IFive0OneGameState[] = [];

    //     data.then((snapshot) => {
    //         return snapshot.toJSON() as IFive0OneGameState[];
    //     }).then((data) => {
    //         data.forEach(item => {
    //             result.push(item);
    //         })

    //     });

    //     return result;
    // }

    // async create(item: IFive0OneGameState) : Promise<IFive0OneGameState> {

    //     console.log(item);

    //     db.five0onegames().child.set(item, error => {

    //     })

    //     // set(db.five0onegames(),item)
    //     //     .then(result => {
    //     //         console.log("After Saving??");
    //     //         console.log(result);
    //     //     })
    //     // .catch(error => {
    //     //     console.log("On save Error??");
    //     //     console.log(error);
    //     // });
    //     return item;
    // }

    // async update(item: IFive0OneGameState) : Promise<IFive0OneGameState> {
    //     update(db.five0onegames(),item);
    //     return item;
    // }

    // delete(key: string): void {
    //     const item = child(db.five0onegames(),key);
    //     remove(item);
    // }

    // deleteAll(): void {
    //     remove(db.five0onegames());
    // }

// }

// export class BermudaDataservice implements IDataservice<IBermudaGameState> {
//     getAll(): IBermudaGameState[] {
//         const data = get(db.bermudagames());
//         const result:IBermudaGameState[] = [];

//         data.then((snapshot) => {
//             return snapshot.toJSON() as IBermudaGameState[];
//         }).then((data) => {
//             data.forEach(item => {
//                 result.push(item);
//             })

//         });

//         return result;
//     }

//     async create(item: IBermudaGameState) : Promise<IBermudaGameState> {

//         push(db.bermudagames(),item);
//         return item;
//     }

//     async update(item: IBermudaGameState) : Promise<IBermudaGameState>{
//         update(db.bermudagames(),item);
//         return item;
//     }

//     delete(key: string): void {
//         const item = child(db.bermudagames(),key);
//         remove(item);
//     }

//     deleteAll(): void {
//         remove(db.bermudagames());
//     }

// }

// export class MickeyMouseDataservice implements IDataservice<IMickeyMouseGameState> {
//     getAll(): IMickeyMouseGameState[] {
//         const data = get(db.mickymousegames());
//         const result:IMickeyMouseGameState[] = [];

//         data.then((snapshot) => {
//             return snapshot.toJSON() as IMickeyMouseGameState[];
//         }).then((data) => {
//             data.forEach(item => {
//                 result.push(item);
//             })

//         });

//         return result;
//     }

//     async create(item: IMickeyMouseGameState) : Promise<IMickeyMouseGameState> {

//         push(db.mickymousegames(),item);
//         return item;
//     }

//     async update(item: IMickeyMouseGameState) : Promise<IMickeyMouseGameState> {
//         update(db.mickymousegames(),item);
//         return item;
//     }

//     delete(key: string): void {
//         const item = child(db.mickymousegames(),key);
//         remove(item);
//     }

//     deleteAll(): void {
//         remove(db.mickymousegames());
//     }

// }
